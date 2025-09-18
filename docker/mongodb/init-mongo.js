// Script d'initialisation MongoDB
db = db.getSiblingDB('nestjs-boilerplate');

// Créer la collection users avec validation
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'password', 'firstName', 'lastName'],
      properties: {
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
          description: 'Email doit être une adresse email valide'
        },
        password: {
          bsonType: 'string',
          minLength: 6,
          description: 'Le mot de passe doit contenir au moins 6 caractères'
        },
        firstName: {
          bsonType: 'string',
          minLength: 1,
          description: 'Le prénom est requis'
        },
        lastName: {
          bsonType: 'string',
          minLength: 1,
          description: 'Le nom est requis'
        },
        role: {
          bsonType: 'string',
          enum: ['user', 'admin'],
          description: 'Le rôle doit être user ou admin'
        },
        isActive: {
          bsonType: 'bool',
          description: 'Statut actif de l\'utilisateur'
        }
      }
    }
  }
});

// Créer des index pour optimiser les performances
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ createdAt: -1 });

// Créer la collection todos avec validation
db.createCollection('todos', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['title', 'userId'],
      properties: {
        title: {
          bsonType: 'string',
          minLength: 1,
          maxLength: 200,
          description: 'Le titre est requis et doit faire moins de 200 caractères'
        },
        description: {
          bsonType: 'string',
          maxLength: 1000,
          description: 'La description doit faire moins de 1000 caractères'
        },
        completed: {
          bsonType: 'bool',
          description: 'Statut de completion de la tâche'
        },
        priority: {
          bsonType: 'string',
          enum: ['low', 'medium', 'high', 'urgent'],
          description: 'La priorité doit être low, medium, high ou urgent'
        },
        userId: {
          bsonType: 'objectId',
          description: 'Référence vers l\'utilisateur propriétaire'
        }
      }
    }
  }
});

// Créer des index pour les todos
db.todos.createIndex({ userId: 1 });
db.todos.createIndex({ completed: 1 });
db.todos.createIndex({ priority: 1 });
db.todos.createIndex({ dueDate: 1 });
db.todos.createIndex({ createdAt: -1 });

print('Base de données nestjs-boilerplate initialisée avec succès!');