# TaskFlow - MERN Task Management Application

TaskFlow is a full-stack task management web application built with MongoDB, Express.js, React.js, and Node.js. It supports user authentication with JWT and lets each logged-in user manage their own tasks.

## Features

- User registration and login
- JWT based authentication
- Protected task routes
- Add, edit, delete, and view tasks
- Toggle task status between pending and completed
- Search tasks by title or description
- Filter tasks by status and priority
- Pagination for task listing
- Responsive dashboard UI
- Frontend and backend form validation

## Tech Stack

- Frontend: React.js, Vite, React Router, Axios, Lucide React
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JSON Web Token, bcryptjs

## Folder Structure

```text
task_1/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
  frontend/
    src/
      api/
      components/
      context/
      pages/
```

## Prerequisites

Install these before running the project:

- Node.js 20.19 or above
- npm
- MongoDB installed locally or a MongoDB Atlas connection string

## Setup Instructions

### 1. Clone or open the project

Open the project folder in your terminal:

```bash
cd task_1
```

### 2. Install dependencies

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

Return to the project root:

```bash
cd ..
```

### 3. Create backend environment file

Copy the example backend environment file:

```bash
copy backend\.env.example backend\.env
```

For macOS/Linux:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` if needed:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management_app
JWT_SECRET=replace-this-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 4. Create frontend environment file

Frontend environment:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start MongoDB

If MongoDB is installed locally, make sure the MongoDB service is running.

For MongoDB Atlas, replace `MONGO_URI` in `backend/.env` with your Atlas connection string.

### 6. Run the backend

Open a terminal from the project root and run:

```bash
cd backend
npm run dev
```

The backend API will run on:

```text
http://localhost:5000/api
```

### 7. Run the frontend

Open another terminal from the project root and run:

```bash
cd frontend
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Available Scripts

Run inside the `backend` folder:

```bash
npm run dev
```

Starts the backend with nodemon.

```bash
npm start
```

Starts the backend with Node.

Run inside the `frontend` folder:

```bash
npm run build
```

Builds the frontend for production.

```bash
npm run dev
```

Starts the frontend development server.

## API Endpoints

### Auth Routes

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Task Routes

All task routes require a JWT token in the request header:

```text
Authorization: Bearer <token>
```

```text
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id
```

Supported query parameters for `GET /api/tasks`:

```text
search
status
priority
page
limit
```

## How To Use

1. Register a new account.
2. Login with your email and password.
3. Add a new task from the dashboard.
4. Edit, delete, or mark tasks as completed.
5. Use search, status filter, priority filter, and pagination to manage tasks.

## Build For Production

Create a production frontend build:

```bash
cd frontend
npm run build
```

The build output will be created inside:

```text
frontend/dist
```

## Submission Checklist

- GitHub repository link
- README with setup instructions
- Screenshots or demo video
- Working registration and login
- Working task CRUD operations
- Working pending/completed toggle
- Search, filter, and pagination demo
