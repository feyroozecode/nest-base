import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Todo, TodoDocument } from '@database/schemas/todo.schema';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { QueryTodosDto } from './dto/query-todos.dto';

@Injectable()
export class TodosService {
  constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>) {}

  async create(
    createTodoDto: CreateTodoDto,
    userId: string,
  ): Promise<TodoDocument> {
    const createdTodo = new this.todoModel({
      ...createTodoDto,
      userId: new Types.ObjectId(userId),
    });
    return createdTodo.save();
  }

  async findAll(userId: string, queryDto: QueryTodosDto = {}) {
    const {
      page = 1,
      limit = 10,
      search,
      completed,
      priority,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      tags,
      dueDateFrom,
      dueDateTo,
    } = queryDto;

    const skip = (page - 1) * limit;
    const query: any = { userId: new Types.ObjectId(userId) };

    // Filtres
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (typeof completed === 'boolean') {
      query.completed = completed;
    }

    if (priority) {
      query.priority = priority;
    }

    if (tags && tags.length > 0) {
      query.tags = { $in: tags };
    }

    // Filtre par date d'échéance
    if (dueDateFrom || dueDateTo) {
      query.dueDate = {};
      if (dueDateFrom) {
        query.dueDate.$gte = new Date(dueDateFrom);
      }
      if (dueDateTo) {
        query.dueDate.$lte = new Date(dueDateTo);
      }
    }

    // Tri
    const sort: any = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const [todos, total] = await Promise.all([
      this.todoModel.find(query).sort(sort).skip(skip).limit(limit).exec(),
      this.todoModel.countDocuments(query).exec(),
    ]);

    return {
      todos,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        limit,
      },
    };
  }

  async findById(id: string, userId: string): Promise<TodoDocument> {
    const todo = await this.todoModel.findOne({
      _id: id,
      userId: new Types.ObjectId(userId),
    });

    if (!todo) {
      throw new NotFoundException('Tâche non trouvée');
    }

    return todo;
  }

  async update(
    id: string,
    updateTodoDto: UpdateTodoDto,
    userId: string,
  ): Promise<TodoDocument> {
    const todo = await this.findById(id, userId);

    const updatedTodo = await this.todoModel.findByIdAndUpdate(
      id,
      updateTodoDto,
      { new: true },
    );

    return updatedTodo;
  }

  async remove(id: string, userId: string): Promise<void> {
    const todo = await this.findById(id, userId);
    await this.todoModel.findByIdAndDelete(id);
  }

  async toggleCompleted(id: string, userId: string): Promise<TodoDocument> {
    const todo = await this.findById(id, userId);

    const updatedTodo = await this.todoModel.findByIdAndUpdate(
      id,
      { 
        completed: !todo.completed,
        completedAt: !todo.completed ? new Date() : undefined,
      },
      { new: true },
    );

    return updatedTodo;
  }

  async getUserStats(userId: string) {
    const userObjectId = new Types.ObjectId(userId);

    const [
      totalTodos,
      completedTodos,
      pendingTodos,
      urgentTodos,
      overdueStats,
    ] = await Promise.all([
      this.todoModel.countDocuments({ userId: userObjectId }),
      this.todoModel.countDocuments({ userId: userObjectId, completed: true }),
      this.todoModel.countDocuments({ userId: userObjectId, completed: false }),
      this.todoModel.countDocuments({
        userId: userObjectId,
        priority: 'urgent',
        completed: false,
      }),
      this.todoModel.countDocuments({
        userId: userObjectId,
        dueDate: { $lt: new Date() },
        completed: false,
      }),
    ]);

    // Statistiques par priorité
    const priorityStats = await this.todoModel.aggregate([
      { $match: { userId: userObjectId } },
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 },
          completed: {
            $sum: { $cond: [{ $eq: ['$completed', true] }, 1, 0] },
          },
        },
      },
    ]);

    return {
      totalTodos,
      completedTodos,
      pendingTodos,
      urgentTodos,
      overdueTodos: overdueStats,
      completionRate: totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0,
      priorityStats: priorityStats.reduce((acc, stat) => {
        acc[stat._id] = {
          total: stat.count,
          completed: stat.completed,
          pending: stat.count - stat.completed,
        };
        return acc;
      }, {}),
    };
  }

  async getRecentActivity(userId: string, limit: number = 10) {
    const recentTodos = await this.todoModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ updatedAt: -1 })
      .limit(limit)
      .select('title completed priority updatedAt')
      .exec();

    return recentTodos;
  }

  async searchTodos(userId: string, searchTerm: string, limit: number = 5) {
    const todos = await this.todoModel
      .find({
        userId: new Types.ObjectId(userId),
        $or: [
          { title: { $regex: searchTerm, $options: 'i' } },
          { description: { $regex: searchTerm, $options: 'i' } },
          { tags: { $regex: searchTerm, $options: 'i' } },
        ],
      })
      .sort({ createdAt: -1 })
      .limit(limit)
      .exec();

    return todos;
  }

  async bulkUpdate(
    ids: string[],
    updateData: Partial<Todo>,
    userId: string,
  ): Promise<{ modifiedCount: number }> {
    const result = await this.todoModel.updateMany(
      {
        _id: { $in: ids.map(id => new Types.ObjectId(id)) },
        userId: new Types.ObjectId(userId),
      },
      updateData,
    );

    return { modifiedCount: result.modifiedCount };
  }

  async bulkDelete(ids: string[], userId: string): Promise<{ deletedCount: number }> {
    const result = await this.todoModel.deleteMany({
      _id: { $in: ids.map(id => new Types.ObjectId(id)) },
      userId: new Types.ObjectId(userId),
    });

    return { deletedCount: result.deletedCount };
  }
}