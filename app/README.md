# Todo List Frontend (React)

A modern todo list application built with React and Vite.

## Features

- ✅ Add, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Beautiful and responsive UI
- ✅ Real-time updates with backend API

## Prerequisites

- Node.js (v16 or higher)
- Backend server running on port 3000

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

Create a production build:

```bash
npm run build
```

## Project Structure

```
app/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx       # Form to add new todos
│   │   ├── TodoList.jsx       # List container
│   │   ├── TodoItem.jsx       # Individual todo item
│   │   └── *.css              # Component styles
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # App entry point
│   └── index.css              # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## API Endpoints

The frontend connects to these backend endpoints:

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `PATCH /api/todos/:id/toggle` - Toggle todo completion
- `DELETE /api/todos/:id` - Delete a todo
