import express from 'express';
import cors from 'cors';
import db from './db.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files from the dist directory (built frontend)
const distPath = join(__dirname, '..', 'dist');
app.use(express.static(distPath));

// Routes

// GET /api/tasks
app.get('/api/tasks', (req, res) => {
    try {
        const tasks = db.prepare('SELECT * FROM tasks').all();
        // Parse JSON fields
        const parsedTasks = tasks.map(task => ({
            ...task,
            tags: task.tags ? JSON.parse(task.tags) : [],
            recurrence: task.recurrence ? JSON.parse(task.recurrence) : undefined,
            dueDate: task.due_date, // Map snake_case to camelCase for frontend
            createdAt: task.created_at,
            updatedAt: task.updated_at
        }));
        res.json(parsedTasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /api/tasks
app.post('/api/tasks', (req, res) => {
    try {
        const { id, title, description, status, priority, dueDate, tags, recurrence, createdAt, updatedAt } = req.body;

        const stmt = db.prepare(`
      INSERT INTO tasks (id, title, description, status, priority, due_date, tags, recurrence, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

        stmt.run(
            id,
            title,
            description,
            status,
            priority,
            dueDate,
            JSON.stringify(tags || []),
            recurrence ? JSON.stringify(recurrence) : null,
            createdAt,
            updatedAt
        );

        res.status(201).json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT /api/tasks/:id
app.put('/api/tasks/:id', (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const currentTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

        if (!currentTask) {
            return res.status(404).json({ error: 'Task not found' });
        }

        // Dynamic update query
        const fields = [];
        const values = [];

        // Map frontend camelCase to DB snake_case
        if (updates.title !== undefined) { fields.push('title = ?'); values.push(updates.title); }
        if (updates.description !== undefined) { fields.push('description = ?'); values.push(updates.description); }
        if (updates.status !== undefined) { fields.push('status = ?'); values.push(updates.status); }
        if (updates.priority !== undefined) { fields.push('priority = ?'); values.push(updates.priority); }
        if (updates.dueDate !== undefined) { fields.push('due_date = ?'); values.push(updates.dueDate); }
        if (updates.tags !== undefined) { fields.push('tags = ?'); values.push(JSON.stringify(updates.tags)); }
        if (updates.recurrence !== undefined) { fields.push('recurrence = ?'); values.push(updates.recurrence ? JSON.stringify(updates.recurrence) : null); }

        // Always update timestamp
        fields.push('updated_at = ?');
        values.push(new Date().toISOString());

        values.push(id); // For WHERE clause

        const query = `UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`;
        db.prepare(query).run(...values);

        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /api/tasks/:id
app.delete('/api/tasks/:id', (req, res) => {
    try {
        const { id } = req.params;
        db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Catch-all route to serve index.html for client-side routing (excluding API routes)
app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Database: ${process.env.DB_PATH || 'default location'}`);
});
