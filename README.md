# Task Management App

A full-stack task management application built with React, Vite, Node.js, Express, MongoDB, Mongoose, JWT authentication, and Tailwind CSS.

## Features

- User registration and login
- JWT-based authentication
- Add, edit, delete tasks
- Search, filter, sort tasks
- Dashboard statistics
- Responsive glassmorphism UI

## Folder Structure

client/
  src/
    components/
    context/
    hooks/
    pages/
    services/
    App.jsx
server/
  controllers/
  config/
  middleware/
  models/
  routes/
  server.js

## Setup

### 1. Install dependencies

Open two terminals: one for the client and one for the server.

#### Server

```bash
cd server
npm install
```

#### Client

```bash
cd client
npm install
```

### 2. Environment variables

Create a `.env` file inside the `server` folder with the following variables. Replace `<db_password>` with your MongoDB Atlas password:

```env
PORT=5000
MONGO_URI=mongodb+srv://shalinijothy27_user:<db_password>@cluster0.9z7ydfa.mongodb.net/task-management?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
```

> Note: If your password contains special characters like `@`, replace them with URL-encoded values (`@` becomes `%40`).

### 3. Run the app

#### Start the server

```bash
cd server
npm run dev
```

#### Start the client

```bash
cd client
npm run dev
```

### 4. Access the app

Open `http://localhost:5173` in your browser.

## Notes

- The client automatically attaches the JWT token from `localStorage` to API requests.
- Protected routes are available only for authenticated users.
- Errors and loading states are displayed consistently.
