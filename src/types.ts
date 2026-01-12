export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface Recurrence {
    type: 'daily' | 'weekly' | 'monthly';
    interval: number;
    nextDueDate: string; // ISO Date
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: Status;
    priority: Priority;
    dueDate?: string; // ISO Date
    tags: string[];
    recurrence?: Recurrence;
    createdAt: string;
    updatedAt: string;
}

export type ColumnId = Status;

export interface Column {
    id: ColumnId;
    title: string;
}
