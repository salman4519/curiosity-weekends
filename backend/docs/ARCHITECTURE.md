# MVC Architecture Documentation

## 📐 Architecture Overview

This project follows the **Model-View-Controller (MVC)** architectural pattern, providing clear separation of concerns and maintainable code structure.

## 🏗️ Project Structure

```
curiosity-weekends/
├── backend/                    # Backend application
│   ├── config/                # Configuration files
│   │   └── db.js             # Database connection
│   ├── models/                # Data models (MVC: Model)
│   │   └── Checklist.js      # Checklist schema/model
│   ├── controllers/           # Request handlers (MVC: Controller)
│   │   └── checklistController.js
│   ├── services/              # Business logic layer
│   │   └── checklistService.js
│   ├── routes/                # Route definitions
│   │   └── checklistRoutes.js
│   ├── middleware/            # Express middleware
│   │   ├── cors.js           # CORS configuration
│   │   ├── logger.js         # Request logging
│   │   └── errorHandler.js   # Error handling
│   ├── utils/                 # Utility functions
│   │   └── validators.js     # Data validation
│   └── server.js             # Application entry point
│
├── frontend/                   # Frontend application
│   ├── index.html             # Main page
│   ├── pages/                 # Other pages
│   ├── assets/                # Images, videos
│   ├── data/                  # Static data files
│   └── code/                  # Frontend JavaScript
│
└── package.json               # Dependencies
```

## 🎯 MVC Components

### Model (models/)
**Purpose**: Define data structure and database schema

- **Checklist.js**: Mongoose schema for checklist entries
- Handles database operations at the schema level
- Defines data validation rules

**Example**:
```javascript
const checklist = new Checklist({
  filledBy: 'Salman',
  type: 'open',
  tasksCompleted: [...]
});
```

### View (frontend/)
**Purpose**: User interface and presentation layer

- HTML files in root and `pages/` directory
- Static assets in `assets/`
- Client-side JavaScript in `code/`

**Note**: In a REST API, "views" are JSON responses rather than HTML templates.

### Controller (controllers/)
**Purpose**: Handle HTTP requests and responses

- Receives requests from routes
- Calls services for business logic
- Sends HTTP responses
- **Does NOT contain business logic** - delegates to services

**Example**:
```javascript
const createChecklist = async (req, res, next) => {
  try {
    const checklist = await checklistService.createChecklist(req.body);
    res.status(201).json({ success: true, data: checklist });
  } catch (error) {
    next(error); // Pass to error handler
  }
};
```

## 🔧 Additional Layers

### Services (services/)
**Purpose**: Business logic layer

- Contains all business logic
- Interacts with models
- Reusable across different controllers
- Handles complex operations

**Example**:
```javascript
class ChecklistService {
  async createChecklist(data) {
    // Validate
    // Sanitize
    // Save to database
    // Return result
  }
}
```

### Routes (routes/)
**Purpose**: Define API endpoints

- Maps URLs to controller methods
- Handles HTTP methods (GET, POST, etc.)
- Minimal logic - just routing

**Example**:
```javascript
router.post('/checklist', createChecklist);
```

### Middleware (middleware/)
**Purpose**: Reusable request processing functions

- **cors.js**: Cross-origin resource sharing
- **logger.js**: Request logging
- **errorHandler.js**: Global error handling

### Utils (utils/)
**Purpose**: Helper functions and utilities

- **validators.js**: Data validation functions
- Reusable across the application

## 🔄 Request Flow

```
1. Client Request
   ↓
2. Express Server (server.js)
   ↓
3. Middleware (CORS, Logger, Body Parser)
   ↓
4. Routes (routes/checklistRoutes.js)
   ↓
5. Controller (controllers/checklistController.js)
   ↓
6. Service (services/checklistService.js)
   ↓
7. Model (models/Checklist.js)
   ↓
8. Database (MongoDB)
   ↓
9. Response flows back up
```

## 📝 Code Organization Principles

### Separation of Concerns
- **Controllers**: Handle HTTP only
- **Services**: Handle business logic
- **Models**: Handle data structure
- **Middleware**: Handle cross-cutting concerns

### Single Responsibility
- Each file has one clear purpose
- Functions do one thing well
- Easy to test and maintain

### DRY (Don't Repeat Yourself)
- Reusable services
- Shared middleware
- Utility functions

## 🚀 Benefits of MVC Architecture

1. **Maintainability**: Easy to find and update code
2. **Testability**: Each layer can be tested independently
3. **Scalability**: Easy to add new features
4. **Team Collaboration**: Clear boundaries for different developers
5. **Code Reusability**: Services can be used by multiple controllers

## 📚 Best Practices

### Controllers Should:
- ✅ Handle HTTP requests/responses
- ✅ Call services for business logic
- ✅ Pass errors to error handler
- ❌ NOT contain business logic
- ❌ NOT directly access database

### Services Should:
- ✅ Contain all business logic
- ✅ Validate and sanitize data
- ✅ Interact with models
- ✅ Handle errors appropriately
- ❌ NOT handle HTTP directly

### Models Should:
- ✅ Define data structure
- ✅ Handle schema validation
- ✅ Provide database interface
- ❌ NOT contain business logic

## 🔍 Example: Creating a Checklist

```javascript
// 1. Route (routes/checklistRoutes.js)
router.post('/checklist', createChecklist);

// 2. Controller (controllers/checklistController.js)
const createChecklist = async (req, res, next) => {
  try {
    const checklist = await checklistService.createChecklist(req.body);
    res.status(201).json({ success: true, data: checklist });
  } catch (error) {
    next(error);
  }
};

// 3. Service (services/checklistService.js)
async createChecklist(data) {
  const validation = validateChecklist(data);
  if (!validation.isValid) throw new Error(...);
  
  const sanitized = sanitizeChecklist(data);
  const checklist = new Checklist(sanitized);
  return await checklist.save();
}

// 4. Model (models/Checklist.js)
const checklistSchema = new mongoose.Schema({...});
```

## 🎓 Learning Resources

- [MVC Pattern](https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93controller)
- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)
- [Node.js Architecture Patterns](https://www.toptal.com/nodejs/nodejs-guide-backend-development)

