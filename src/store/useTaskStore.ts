import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { addDays, addWeeks, addMonths } from 'date-fns';
import type { Task, Status } from '../types';

const API_URL = 'http://localhost:3000/api';

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;
    fetchTasks: () => Promise<void>;
    addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
    updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
    moveTask: (id: string, newStatus: Status) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    isLoading: false,
    error: null,

    fetchTasks: async () => {
        set({ isLoading: true });
        try {
            const response = await fetch(`${API_URL}/tasks`);
            if (!response.ok) throw new Error('Failed to fetch tasks');
            const data = await response.json();
            set({ tasks: data, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    addTask: async (taskData) => {
        const newTask: Task = {
            ...taskData,
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        // Optimistic update
        set((state) => ({ tasks: [...state.tasks, newTask] }));

        try {
            await fetch(`${API_URL}/tasks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newTask),
            });
        } catch (error: any) {
            set({ error: error.message });
            // Revert on failure (could improve this)
            set((state) => ({ tasks: state.tasks.filter((t) => t.id !== newTask.id) }));
        }
    },

    updateTask: async (id, updates) => {
        // Optimistic update
        set((state) => ({
            tasks: state.tasks.map((task) =>
                task.id === id ? { ...task, ...updates, updatedAt: new Date().toISOString() } : task
            ),
        }));

        try {
            await fetch(`${API_URL}/tasks/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updates),
            });
        } catch (error: any) {
            set({ error: error.message });
            // Revert logic would be needed here for robustness
        }
    },

    deleteTask: async (id) => {
        const previousTasks = get().tasks;
        set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }));

        try {
            await fetch(`${API_URL}/tasks/${id}`, {
                method: 'DELETE',
            });
        } catch (error: any) {
            set({ error: error.message, tasks: previousTasks });
        }
    },

    moveTask: async (id, newStatus) => {
        const task = get().tasks.find((t) => t.id === id);
        if (!task) return;

        // 1. Optimistic move
        set((state) => ({
            tasks: state.tasks.map((t) =>
                t.id === id ? { ...t, status: newStatus, updatedAt: new Date().toISOString() } : t
            ),
        }));

        // 2. Handle Recurrence
        if (newStatus === 'done' && task.recurrence && task.status !== 'done') {
            const { recurrence } = task;
            let nextDate = new Date();
            const baseDate = task.dueDate ? new Date(task.dueDate) : new Date();

            if (recurrence.type === 'daily') nextDate = addDays(baseDate, recurrence.interval);
            if (recurrence.type === 'weekly') nextDate = addWeeks(baseDate, recurrence.interval);
            if (recurrence.type === 'monthly') nextDate = addMonths(baseDate, recurrence.interval);

            const nextTask: Task = {
                ...task,
                id: uuidv4(),
                status: 'todo',
                dueDate: nextDate.toISOString(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            // Add next task optimistically
            set((state) => ({ tasks: [...state.tasks, nextTask] }));

            // Sync next task to API
            setTimeout(() => { // Small delay to ensure order or just fire both
                fetch(`${API_URL}/tasks`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(nextTask),
                }).catch(err => console.error(err));
            }, 0);
        }

        // 3. Sync move to API
        try {
            await fetch(`${API_URL}/tasks/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
        } catch (error: any) {
            set({ error: error.message });
        }
    },
}));
