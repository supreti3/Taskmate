# Taskmate - AI-Assisted Task Management Application

A professional full-stack task management application built with FastAPI backend and React + Vite frontend, featuring modern UI components, drag-and-drop task reordering, AI-powered task improvements, and comprehensive state management.

## 🚀 Features

- **User Authentication** - Secure JWT-based authentication with email/password
- **Task Management** - Full CRUD operations for tasks
- **Drag & Drop** - Reorder tasks with beautiful animations
- **AI Integration** - Improve task descriptions with AI assistance
- **Search & Filters** - Find tasks quickly with search and filter by status
- **Modern UI** - Built with Radix UI primitives and Tailwind CSS
- **Smooth Animations** - Framer Motion animations throughout
- **State Management** - Zustand for efficient global state
- **Protected Routes** - Secure route handling with authentication checks

## 🛠 Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **SQLite** - Lightweight database (local) / PostgreSQL (production)
- **PassLib** - Password hashing with bcrypt
- **Python-Jose** - JWT token handling
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **Python-dotenv** - Environment variable management

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Zustand** - State management
- **Axios** - HTTP client with interceptors
- **Radix UI** - Accessible UI primitives
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Beautiful DnD** - Drag and drop functionality
- **Lucide React** - Icon library

## 📁 Project Structure

```
Taskmate/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI application entry point
│   │   ├── db.py                # Database configuration
│   │   ├── models.py            # SQLAlchemy models (User, Task)
│   │   ├── schemas.py           # Pydantic schemas
│   │   ├── crud.py              # Database operations
│   │   ├── auth.py              # Authentication utilities
│   │   ├── utils.py             # Utility functions (AI improvement)
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── auth_routes.py   # Authentication routes
│   │   │   ├── task_routes.py   # Task CRUD routes
│   │   │   └── ai_routes.py     # AI improvement routes
│   │   └── db.sqlite3           # SQLite database (created automatically)
│   ├── requirements.txt
│   ├── start.sh                 # Start script for Render deployment
│   └── venv/                    # Virtual environment
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── axiosClient.js    # Axios instance with interceptors
│   │   │   ├── auth.js           # Authentication API
│   │   │   ├── tasks.js          # Task API
│   │   │   └── ai.js             # AI API
│   │   ├── components/
│   │   │   ├── ui/               # Reusable UI components
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Label.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   └── Checkbox.jsx
│   │   │   └── tasks/            # Task-specific components
│   │   │       ├── TaskItem.jsx
│   │   │       ├── TaskList.jsx
│   │   │       └── TaskForm.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Settings.jsx
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx
│   │   │   └── AuthLayout.jsx
│   │   ├── store/
│   │   │   ├── authStore.js      # Zustand auth store
│   │   │   └── taskStore.js      # Zustand task store
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useTasks.js
│   │   ├── lib/
│   │   │   └── utils.js          # Utility functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── render.yaml                   # Render deployment configuration
└── README.md
```

## 📦 Installation & Setup

### Prerequisites
- Python 3.9 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. **Create and activate virtual environment (from project root):**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r backend/requirements.txt
   ```

3. **Create `.env` file (optional, for custom configuration):**
   ```bash
   # Copy from .env.example if you have one
   SECRET_KEY=your-secret-key-change-in-production
   DATABASE_URL=sqlite:///./db.sqlite3
   CORS_ORIGINS=http://localhost:5173,http://localhost:3000
   ```

4. **Run the backend server (from project root):**
   ```bash
   .venv/bin/python -m uvicorn app.main:app --app-dir backend --reload --host 0.0.0.0 --port 8000
   ```

   The API will be available at `http://localhost:8000`
   - API documentation (Swagger UI): `http://localhost:8000/docs`
   - ReDoc documentation: `http://localhost:8000/redoc`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional, for custom API URL):**
   ```bash
   # For local development
   VITE_API_URL=http://localhost:8000
   
   # For production, use your backend URL
   # VITE_API_URL=https://your-backend.onrender.com
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173`

   **IMPORTANT:** Always use `npm run dev` to start the frontend. Do NOT open `index.html` directly in the browser as it will cause CORS errors.

## 🔌 API Endpoints

### Authentication
- `POST /auth/signup` - Create a new user account
  - Body: `{ "email": "user@example.com", "password": "password123" }`
- `POST /auth/login` - Login and receive JWT token
  - Body: `username=user@example.com&password=password123` (form data)

### Tasks (Requires Authentication)
- `GET /tasks` - Get all tasks for the authenticated user
- `POST /tasks` - Create a new task
  - Body: `{ "title": "Task title", "description": "Task description", "completed": false }`
- `PUT /tasks/{id}` - Update a task
  - Body: `{ "title": "Updated title", "completed": true }`
- `DELETE /tasks/{id}` - Delete a task

### AI (Requires Authentication)
- `POST /tasks/improve` - Get AI-improved task description
  - Body: `{ "text": "Original task description" }`
  - Response: `{ "improved_text": "Improved: Original task description" }`

## 🎯 Usage

1. **Start the backend server** (from project root):
   ```bash
   source .venv/bin/activate
   uvicorn app.main:app --app-dir backend --reload
   ```

2. **Start the frontend server** (from `frontend/` directory):
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

4. **Sign up** for a new account or **login** with existing credentials

5. **Create, edit, and manage your tasks** on the dashboard:
   - Click "Add New Task" to create a task
   - Use the search bar to find tasks
   - Filter by All/Active/Completed
   - Drag and drop to reorder tasks
   - Click "Improve with AI" to enhance task descriptions
   - Toggle completion status with checkboxes

## 🚀 Deployment to Render

### Prerequisites
- Render account
- Git repository with your code

### Steps

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Create a new Render Blueprint**:
   - Go to Render Dashboard
   - Click "New" → "Blueprint"
   - Connect your repository
   - Render will automatically detect `render.yaml`

3. **Configure Environment Variables**:
   - Backend service will auto-generate `SECRET_KEY`
   - Frontend service will auto-configure `VITE_API_URL` from backend service
   - Database connection string will be auto-configured

4. **Deploy**:
   - Render will build and deploy both services automatically
   - Backend will be available at `https://taskmate-backend.onrender.com`
   - Frontend will be available at `https://taskmate-frontend.onrender.com`

### Manual Deployment (Alternative)

If you prefer to deploy services separately:

#### Backend Service
1. Create new "Web Service"
2. Connect your repository
3. Set:
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `chmod +x start.sh && ./start.sh`
4. Add environment variables:
   - `SECRET_KEY` (generate a secure random string)
   - `DATABASE_URL` (from your PostgreSQL database)
   - `CORS_ORIGINS` (your frontend URL)

#### Frontend Service
1. Create new "Static Site" or "Web Service"
2. Connect your repository
3. Set:
   - **Root Directory**: `frontend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Add environment variable:
   - `VITE_API_URL` (your backend URL)

## 🎨 Features in Detail

### Authentication
- Secure JWT token-based authentication
- Tokens stored in localStorage
- Automatic token attachment to API requests via Axios interceptors
- Protected routes that redirect to login if not authenticated

### Task Management
- Create, read, update, and delete tasks
- Mark tasks as completed/incomplete
- Search tasks by title or description
- Filter tasks by status (all, active, completed)
- Drag and drop to reorder tasks (UI only, backend persistence can be added)

### AI Integration
- Click "Improve with AI" button in task form
- Placeholder function that can be replaced with actual AI API
- Currently returns "Improved: " + original text

### UI/UX
- Modern, clean interface with Tailwind CSS
- Smooth animations with Framer Motion
- Accessible components built with Radix UI
- Responsive design for mobile and desktop
- Loading states and error handling
- Beautiful drag and drop interactions

## 🔧 Development Notes

- The database file (`db.sqlite3`) is automatically created in `backend/` on first run
- JWT tokens are stored in browser localStorage
- The AI improvement endpoint uses a placeholder function in `backend/app/utils.py`
- CORS is configured to allow requests from `localhost:5173` and `localhost:3000` by default
- State management uses Zustand for efficient updates
- All API calls go through Axios interceptors for automatic token handling
- Environment variables are loaded using `python-dotenv` in backend and Vite's `import.meta.env` in frontend

## 📝 Git Commit Plan

Here's a suggested commit plan for organizing your changes:

### Commit 1: Backend foundation
**Files:**
- `backend/app/db.py`
- `backend/app/models.py`
- `backend/app/schemas.py`
- `backend/app/crud.py`
- `backend/app/auth.py`
- `backend/app/utils.py`
- `backend/app/main.py`
- `backend/requirements.txt`

**Message:** `feat: add backend foundation with database models and authentication`

### Commit 2: Backend routes
**Files:**
- `backend/app/routes/auth_routes.py`
- `backend/app/routes/task_routes.py`
- `backend/app/routes/ai_routes.py`

**Message:** `feat: add API routes for authentication, tasks, and AI`

### Commit 3: Backend deployment
**Files:**
- `backend/start.sh`

**Message:** `feat: add backend deployment script for Render`

### Commit 4: Frontend setup and configuration
**Files:**
- `frontend/package.json`
- `frontend/vite.config.js`
- `frontend/tailwind.config.js`
- `frontend/postcss.config.js`
- `frontend/index.html`
- `frontend/src/index.css`

**Message:** `feat: setup frontend with Vite, Tailwind CSS, and project configuration`

### Commit 5: Frontend API and state management
**Files:**
- `frontend/src/api/axiosClient.js`
- `frontend/src/api/auth.js`
- `frontend/src/api/tasks.js`
- `frontend/src/api/ai.js`
- `frontend/src/store/authStore.js`
- `frontend/src/store/taskStore.js`
- `frontend/src/lib/utils.js`

**Message:** `feat: add API client with environment variables, services, and Zustand state management`

### Commit 6: UI components
**Files:**
- `frontend/src/components/ui/Button.jsx`
- `frontend/src/components/ui/Input.jsx`
- `frontend/src/components/ui/Label.jsx`
- `frontend/src/components/ui/Card.jsx`
- `frontend/src/components/ui/Modal.jsx`
- `frontend/src/components/ui/Loader.jsx`
- `frontend/src/components/ui/Checkbox.jsx`

**Message:** `feat: add reusable UI components with Radix UI primitives`

### Commit 7: Task components
**Files:**
- `frontend/src/components/tasks/TaskItem.jsx`
- `frontend/src/components/tasks/TaskList.jsx`
- `frontend/src/components/tasks/TaskForm.jsx`

**Message:** `feat: add task components with drag-and-drop functionality`

### Commit 8: Pages and layouts
**Files:**
- `frontend/src/pages/Login.jsx`
- `frontend/src/pages/Signup.jsx`
- `frontend/src/pages/Dashboard.jsx`
- `frontend/src/pages/Settings.jsx`
- `frontend/src/layout/AuthLayout.jsx`
- `frontend/src/layout/AppLayout.jsx`

**Message:** `feat: add authentication pages and dashboard with search and filters`

### Commit 9: Hooks and app setup
**Files:**
- `frontend/src/hooks/useAuth.js`
- `frontend/src/hooks/useTasks.js`
- `frontend/src/App.jsx`
- `frontend/src/main.jsx`

**Message:** `feat: add custom hooks and complete app setup with routing`

### Commit 10: Deployment configuration
**Files:**
- `render.yaml`

**Message:** `feat: add Render deployment configuration`

### Commit 11: Documentation
**Files:**
- `README.md`

**Message:** `docs: add comprehensive README with setup instructions and deployment guide`

## 🚨 Troubleshooting

### CORS Errors
- **Problem**: CORS errors when accessing the API
- **Solution**: 
  - Make sure backend is running on port 8000
  - Check that `CORS_ORIGINS` includes your frontend URL
  - Ensure you're using `npm run dev` (not opening HTML directly)

### Module Not Found Errors
- **Problem**: `ModuleNotFoundError` in backend
- **Solution**: 
  - Activate virtual environment: `source .venv/bin/activate`
  - Install dependencies: `pip install -r backend/requirements.txt`

### Frontend Not Loading
- **Problem**: Blank page or errors in browser console
- **Solution**:
  - Make sure you're using `npm run dev` (not file://)
  - Check that all dependencies are installed: `npm install`
  - Verify `VITE_API_URL` is set correctly in `.env`

### Database Errors
- **Problem**: Database connection errors
- **Solution**:
  - Check that `db.sqlite3` file is being created
  - Verify database path in `backend/app/db.py`
  - For production, ensure PostgreSQL connection string is correct

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
