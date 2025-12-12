# Curiosity Weekends - Backend API

## 🏗️ Architecture

This backend follows the **MVC (Model-View-Controller)** architectural pattern with a services layer.

## 📁 Project Structure

```
backend/
├── config/              # Configuration files
│   └── db.js           # MongoDB connection
├── models/             # Data Models (MVC: Model)
│   └── Checklist.js
├── controllers/        # Request Handlers (MVC: Controller)
│   └── checklistController.js
├── services/           # Business Logic Layer
│   └── checklistService.js
├── routes/             # Route Definitions
│   └── checklistRoutes.js
├── middleware/         # Express Middleware
│   ├── cors.js
│   ├── logger.js
│   └── errorHandler.js
├── utils/              # Utility Functions
│   └── validators.js
├── server.js           # Application Entry Point
└── package.json        # Dependencies
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Set Up Environment Variables
Copy `.env.example` to `.env` and update:
```bash
cp .env.example .env
```

Update `MONGODB_URI` with your MongoDB connection string.

### 3. Start the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

## 📡 API Endpoints

- `GET /api/health` - Health check
- `POST /api/checklist` - Create new checklist entry
- `GET /api/lab-status` - Get current lab status (open/closed)
- `GET /api/checklists` - Get checklist history (supports `?limit=50&type=open`)

## 🔧 Configuration

The backend runs on port 3000 by default. Configure via `.env`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/curiosity-weekends
NODE_ENV=development
CORS_ORIGIN=*
```

## 📖 Documentation

See the root `ARCHITECTURE.md` for detailed MVC documentation.






