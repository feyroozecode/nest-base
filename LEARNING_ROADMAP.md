# 🎓 NestJS Boilerplate Learning Roadmap

## 📋 Project Overview
This NestJS boilerplate provides a modern foundation for building scalable APIs with MongoDB, JWT authentication, and TypeScript. Use this roadmap to systematically explore and master the codebase.

## 🏗️ Architecture Overview
- **Framework**: NestJS (Node.js framework inspired by Angular)
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with Passport.js strategies
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest framework
- **Code Quality**: ESLint, Prettier, TypeScript

---

## 🎯 Learning Path

### Phase 1: Foundation & Setup (Week 1)

#### 1.1 Environment Setup
- [ ] **File**: `.env.example` → `.env`
  - Understand environment variables configuration
  - Learn about NODE_ENV, MongoDB URI, JWT secrets
  - Practice: Modify database connection string

#### 1.2 Entry Point Analysis
- [ ] **File**: `src/main.ts` (Lines 13-88)
  - Study application bootstrap process
  - Understand middleware setup (helmet, compression, CORS)
  - Explore global pipes, filters, and interceptors
  - Practice: Add custom middleware

#### 1.3 Module Structure
- [ ] **File**: `src/app.module.ts`
  - Learn NestJS module system
  - Understand dependency injection
  - Explore ConfigModule, ThrottlerModule setup
  - Practice: Add a new module import

### Phase 2: Database & Schema Design (Week 2)

#### 2.1 Database Connection
- [ ] **File**: `src/database/database.module.ts`
  - Understand MongoDB connection with Mongoose
  - Learn about connection options and configuration
  - Practice: Modify connection pool settings

#### 2.2 Schema Definitions
- [ ] **Files**: 
  - `src/database/schemas/user.schema.ts`
  - `src/database/schemas/todo.schema.ts`
- Learn Mongoose schema definition
- Understand decorators: `@Schema()`, `@Prop()`
- Explore field types, validation, and indexes
- Practice: Create a new schema (e.g., Category)

#### 2.3 Data Seeding
- [ ] **File**: `src/database/seeders/index.ts`
  - Understand database seeding concepts
  - Learn how to populate initial data
  - Practice: Create seed data for your new schema

### Phase 3: Authentication & Security (Week 3)

#### 3.1 Authentication Module
- [ ] **Files**:
  - `src/modules/auth/auth.module.ts`
  - `src/modules/auth/auth.service.ts`
  - `src/modules/auth/auth.controller.ts`
- Study JWT implementation
- Understand password hashing with bcrypt
- Learn login/register flow
- Practice: Add password reset functionality

#### 3.2 Passport Strategies
- [ ] **Files**:
  - `src/modules/auth/strategies/jwt.strategy.ts`
  - `src/modules/auth/strategies/local.strategy.ts`
- Understand Passport.js integration
- Learn JWT token validation
- Study local authentication strategy
- Practice: Implement OAuth2 strategy

#### 3.3 Guards & Decorators
- [ ] **Files**:
  - `src/shared/guards/jwt-auth.guard.ts`
  - `src/shared/guards/roles.guard.ts`
  - `src/shared/decorators/roles.decorator.ts`
- Learn route protection mechanisms
- Understand role-based access control (RBAC)
- Study custom decorators
- Practice: Create permission-based guards

### Phase 4: API Development (Week 4)

#### 4.1 Controller Patterns
- [ ] **Files**:
  - `src/modules/users/users.controller.ts`
  - `src/modules/todos/todos.controller.ts`
- Study REST API design patterns
- Learn HTTP methods implementation
- Understand route parameters and query strings
- Practice: Add pagination to existing endpoints

#### 4.2 Service Layer
- [ ] **Files**:
  - `src/modules/users/users.service.ts`
  - `src/modules/todos/todos.service.ts`
- Understand business logic separation
- Learn MongoDB operations with Mongoose
- Study error handling patterns
- Practice: Implement bulk operations

#### 4.3 DTOs & Validation
- [ ] **Directories**:
  - `src/modules/users/dto/`
  - `src/modules/todos/dto/`
- Learn Data Transfer Objects concept
- Understand validation decorators
- Study input transformation
- Practice: Create complex validation rules

### Phase 5: Advanced Features (Week 5)

#### 5.1 Error Handling
- [ ] **File**: `src/shared/filters/http-exception.filter.ts`
- Learn global exception handling
- Understand custom exception filters
- Study error response formatting
- Practice: Add custom exceptions

#### 5.2 Response Transformation
- [ ] **File**: `src/shared/interceptors/response.interceptor.ts`
- Understand response interceptors
- Learn data transformation patterns
- Study consistent API responses
- Practice: Add response timing interceptor

#### 5.3 Custom Pipes
- [ ] **File**: `src/shared/pipes/parse-objectid.pipe.ts`
- Learn custom validation pipes
- Understand MongoDB ObjectId parsing
- Study pipe transformation
- Practice: Create custom validation pipe

### Phase 6: Testing & Quality (Week 6)

#### 6.1 Unit Testing
- [ ] **Configuration**: `package.json` (Jest setup)
- Learn Jest testing framework
- Understand test file patterns (`*.spec.ts`)
- Study mocking strategies
- Practice: Write tests for auth service

#### 6.2 E2E Testing
- [ ] **Directory**: `test/`
- Learn end-to-end testing concepts
- Understand supertest integration
- Study test database setup
- Practice: Create complete API tests

#### 6.3 Code Quality Tools
- [ ] **Files**: `.eslintrc.js`, `.prettierrc`, `tsconfig.json`
- Learn ESLint configuration
- Understand Prettier formatting
- Study TypeScript compiler options
- Practice: Add custom linting rules

---

## 🚀 Practical Exercises

### Beginner Level
1. **Add a new field** to User schema and update DTOs
2. **Create a health check** endpoint
3. **Implement soft delete** for todos
4. **Add email validation** to registration

### Intermediate Level
1. **Implement file upload** functionality
2. **Add search and filtering** to todos
3. **Create audit logs** for user actions
4. **Implement rate limiting** per user

### Advanced Level
1. **Add Redis caching** layer
2. **Implement WebSocket** for real-time updates
3. **Create microservices** communication
4. **Add database transactions**

---

## 📚 Key Concepts to Master

### NestJS Core Concepts
- [ ] **Modules**: Organizing application structure
- [ ] **Controllers**: Handling HTTP requests
- [ ] **Services/Providers**: Business logic and dependency injection
- [ ] **Middleware**: Request/response processing
- [ ] **Guards**: Route protection and authentication
- [ ] **Interceptors**: Request/response transformation
- [ ] **Pipes**: Data validation and transformation
- [ ] **Filters**: Exception handling

### Database & MongoDB
- [ ] **Schemas**: Document structure definition
- [ ] **Queries**: CRUD operations with Mongoose
- [ ] **Indexing**: Performance optimization
- [ ] **Aggregation**: Complex data operations
- [ ] **Transactions**: Data consistency
- [ ] **Population**: Document references

### Security & Authentication
- [ ] **JWT**: Token-based authentication
- [ ] **Passport**: Authentication strategies
- [ ] **Hashing**: Password security with bcrypt
- [ ] **CORS**: Cross-origin resource sharing
- [ ] **Helmet**: Security headers
- [ ] **Rate Limiting**: DoS protection

### API Design
- [ ] **REST Principles**: Resource-based URLs
- [ ] **HTTP Status Codes**: Proper response codes
- [ ] **Validation**: Input sanitization
- [ ] **Documentation**: OpenAPI/Swagger
- [ ] **Versioning**: API evolution strategies
- [ ] **Error Handling**: Consistent error responses

---

## 🔧 Development Commands

```bash
# Development
npm run start:dev          # Start with hot reload
npm run start:debug        # Start with debugging

# Building
npm run build             # Compile TypeScript
npm run start:prod        # Production server

# Code Quality
npm run lint              # ESLint check
npm run format            # Prettier formatting

# Testing
npm run test              # Unit tests
npm run test:watch        # Watch mode
npm run test:cov          # Coverage report
npm run test:e2e          # End-to-end tests

# Database
npm run seed              # Seed database
```

---

## 📖 Recommended Reading Order

1. **NestJS Documentation** - Official docs for core concepts
2. **Mongoose Documentation** - MongoDB object modeling
3. **Passport.js Guide** - Authentication strategies
4. **Jest Documentation** - Testing framework
5. **TypeScript Handbook** - Language features
6. **MongoDB Manual** - Database operations

---

## 🎯 Learning Checkpoints

### Week 1-2 Checkpoint
- [ ] Can explain NestJS module system
- [ ] Successfully modified database schemas
- [ ] Added new environment variables
- [ ] Created a simple CRUD endpoint

### Week 3-4 Checkpoint  
- [ ] Implemented custom authentication guard
- [ ] Created role-based access control
- [ ] Built complex validation DTOs
- [ ] Added error handling middleware

### Week 5-6 Checkpoint
- [ ] Written comprehensive unit tests
- [ ] Created end-to-end test suites
- [ ] Implemented advanced features (caching, etc.)
- [ ] Deployed application successfully

---

## 🌟 Next Steps

After completing this roadmap:
1. **Build a complete project** using this boilerplate
2. **Contribute to open source** NestJS projects
3. **Explore microservices** architecture
4. **Learn GraphQL** integration with NestJS
5. **Study advanced patterns** (CQRS, Event Sourcing)

---

## 📞 Resources & Community

- **NestJS Discord**: Join the community
- **GitHub Issues**: Contribute to the framework  
- **Stack Overflow**: Get help with specific problems
- **YouTube Tutorials**: Visual learning resources

---

*Happy Learning! 🚀*

> Remember: The best way to learn is by building. Use this boilerplate as a foundation for your own projects and experiment with different features and patterns.