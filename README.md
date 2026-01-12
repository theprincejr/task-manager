# Task Manager App by the_prince.jr

A feature-rich Task Manager application built with **React**, **TypeScript**, and a local **Node.js + SQLite** backend. Designed with a Netflix-inspired dark UI.

## Features

- **Kanban Board**: Drag and drop tasks between columns.
- **My Tasks List**: A detailed list view of all tasks.
- **Task Management**: Create, Edit, Delete tasks.
- **Recurring Tasks**: Support for daily, weekly, and monthly recurrence.
- **Calendar Integration**: Set due dates and times easily.
- **Local Persistence**: Data is saved locally in an SQLite database (`tasks.db`).

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

## Getting Started

### 1. Install Dependencies

Open a terminal in the project root and run:

```bash
npm install
```

### 2. Run the Application

This project uses `concurrently` to run both the frontend (Vite) and the backend (Express) with a single command:

```bash
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000

The first time you run this, a `tasks.db` file will be created in the `server/` directory automatically.

## Project Structure

- `src/`: React Frontend code
    - `components/`: UI components (Board, Forms, Views)
    - `store/`: Zustand state management
- `server/`: Backend code
    - `index.js`: Express server entry point
    - `db.js`: SQLite database setup
    - `routes.js`: API routes

