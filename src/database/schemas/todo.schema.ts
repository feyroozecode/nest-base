import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from './user.schema';

export type TodoDocument = Todo & Document;

export enum TodoPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

@Schema({
  timestamps: true,
  toJSON: {
    transform: function (doc, ret) {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Todo {
  @Prop({
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 200,
  })
  title: string;

  @Prop({
    trim: true,
    maxlength: 1000,
  })
  description: string;

  @Prop({
    default: false,
  })
  completed: boolean;

  @Prop({
    type: String,
    enum: TodoPriority,
    default: TodoPriority.MEDIUM,
  })
  priority: TodoPriority;

  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    required: true,
  })
  userId: Types.ObjectId;

  @Prop()
  dueDate: Date;

  @Prop()
  completedAt: Date;

  @Prop({
    type: [String],
    default: [],
  })
  tags: string[];

  @Prop({
    default: 0,
  })
  position: number;

  @Prop({
    cache: true,
    get(value) {
      return value.toUpperCase();
    },
    
  })
  category: string;
}

export const TodoSchema = SchemaFactory.createForClass(Todo);

// Index pour optimiser les recherches
TodoSchema.index({ userId: 1 });
TodoSchema.index({ completed: 1 });
TodoSchema.index({ priority: 1 });
TodoSchema.index({ dueDate: 1 });
TodoSchema.index({ createdAt: -1 });
TodoSchema.index({ tags: 1 });

// Index composé pour les requêtes courantes
TodoSchema.index({ userId: 1, completed: 1 });
TodoSchema.index({ userId: 1, priority: 1 });

// Middleware pour mettre à jour completedAt
TodoSchema.pre<TodoDocument>('save', function (next) {
  if (this.isModified('completed')) {
    if (this.completed) {
      this.completedAt = new Date();
    } else {
      this.completedAt = undefined;
    }
  }
  next();
});