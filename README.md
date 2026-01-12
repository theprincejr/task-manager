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

## Docker Deployment

### Using Docker Compose (Recommended)

The easiest way to run the application in Docker:

```bash
# Build and start the container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down

# Stop and remove volumes (deletes all data)
docker-compose down -v
```

The application will be available at http://localhost:3000

### Using Docker CLI

Alternatively, you can use Docker commands directly:

```bash
# Build the image
docker build -t task-manager:latest .

# Run the container
docker run -d \
  -p 3000:3000 \
  -v task-manager-data:/app/data \
  --name task-manager \
  task-manager:latest

# View logs
docker logs -f task-manager

# Stop and remove the container
docker stop task-manager
docker rm task-manager
```

### Data Persistence

The SQLite database is stored in a Docker volume at `/app/data/tasks.db`. This ensures your tasks persist across container restarts and updates.

To backup your data:
```bash
# Copy database from container
docker cp task-manager:/app/data/tasks.db ./backup-tasks.db
```

To restore data:
```bash
# Copy database to container
docker cp ./backup-tasks.db task-manager:/app/data/tasks.db

# Restart container
docker restart task-manager
```

### Environment Variables

You can customize the application using environment variables:

- `PORT`: Server port (default: 3000)
- `DB_PATH`: Database file path (default: /app/data/tasks.db)
- `NODE_ENV`: Environment mode (default: production)

Example with custom port:
```bash
docker run -d \
  -p 8080:8080 \
  -e PORT=8080 \
  -v task-manager-data:/app/data \
  --name task-manager \
  task-manager:latest
```

### Troubleshooting

#### Build Issues

**Problem:** Build fails with "npm ci" error
```
Solution: Ensure Docker Desktop is running and you have a stable internet connection.
```

**Problem:** TypeScript compilation errors during build
```
Solution: Run `npm run build` locally first to catch any TypeScript errors before building the Docker image.
```

#### Runtime Issues

**Problem:** Container starts but immediately crashes
```bash
# Check the logs
docker logs task-manager

# Common fix: Rebuild without cache
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

**Problem:** Cannot access application at http://localhost:3000
```bash
# Check if container is running
docker ps

# Check if port is already in use
# On Windows PowerShell:
Get-NetTCPConnection -LocalPort 3000

# Change port in docker-compose.yml if needed:
ports:
  - "8080:3000"  # Access on port 8080 instead
```

**Problem:** Data not persisting after container restart
```bash
# Ensure you're not using -v flag with docker-compose down
# This removes volumes:
docker-compose down -v  # ❌ Deletes data

# This preserves volumes:
docker-compose down     # ✅ Keeps data
```

### Docker Image Details

- **Base Image**: Node.js 20 Alpine
- **Image Size**: ~150-200MB
- **Build Time**: ~3-5 minutes (first build)
- **Architecture**: Multi-stage build for optimization
- **Security**: Runs as non-root user (nodejs:1001)

### Health Check

The container includes a health check that verifies the API is responding:

```bash
# Check container health status
docker ps

# Manually test health endpoint
curl http://localhost:3000/api/tasks
```
