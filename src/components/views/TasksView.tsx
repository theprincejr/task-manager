import { useTaskStore } from '../../store/useTaskStore';
import { format, isValid } from 'date-fns';
import { CheckCircle2, Circle, Calendar, Clock, Edit, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Task, Priority } from '../../types';

interface TasksViewProps {
    onEditTask?: (task: Task) => void;
}

export function TasksView({ onEditTask }: TasksViewProps) {
    const { tasks, updateTask, deleteTask } = useTaskStore();

    const toggleTaskStatus = async (task: Task) => {
        const newStatus = task.status === 'done' ? 'todo' : 'done';
        await updateTask(task.id, { status: newStatus });
    };

    const getPriorityColor = (priority: Priority) => {
        switch (priority) {
            case 'high': return 'text-red-500';
            case 'medium': return 'text-yellow-500';
            case 'low': return 'text-emerald-500';
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        if (!isValid(date)) return null;
        return format(date, 'MMM d, h:mm a');
    };

    // Sort tasks: pending first, then by priority/date
    const sortedTasks = [...tasks].sort((a, b) => {
        if (a.status === 'done' && b.status !== 'done') return 1;
        if (a.status !== 'done' && b.status === 'done') return -1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return (
        <div className="max-w-4xl mx-auto pb-10">
            <div className="bg-netflix-dark rounded-lg border border-neutral-800 overflow-hidden">
                {tasks.length === 0 ? (
                    <div className="p-8 text-center text-netflix-grey">
                        <p>No tasks found. Create one to get started!</p>
                    </div>
                ) : (
                    <div className="divide-y divide-neutral-800">
                        {sortedTasks.map((task) => (
                            <div
                                key={task.id}
                                className="group flex items-center gap-4 p-4 hover:bg-neutral-800/50 transition-colors"
                            >
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleTaskStatus(task);
                                    }}
                                    className="text-netflix-grey hover:text-netflix-red transition-colors flex-shrink-0"
                                >
                                    {task.status === 'done' ? (
                                        <CheckCircle2 className="text-netflix-red" size={22} />
                                    ) : (
                                        <Circle size={22} />
                                    )}
                                </button>

                                <div
                                    className={cn(
                                        "flex-1 min-w-0 cursor-pointer",
                                        task.status === 'done' && "opacity-50 line-through"
                                    )}
                                    onClick={() => onEditTask?.(task)}
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-white font-medium truncate">{task.title}</h3>
                                        <span className={cn("text-xs px-1.5 py-0.5 rounded uppercase font-bold bg-neutral-800", getPriorityColor(task.priority))}>
                                            {task.priority}
                                        </span>
                                        {task.recurrence && (
                                            <span className="text-xs text-netflix-blue flex items-center gap-1 bg-blue-900/20 px-1.5 py-0.5 rounded">
                                                <Clock size={10} /> Recurring
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-4 text-xs text-netflix-grey">
                                        {task.description && (
                                            <p className="truncate max-w-md">{task.description}</p>
                                        )}
                                        {task.dueDate && (
                                            <div className={cn("flex items-center gap-1", new Date(task.dueDate) < new Date() && task.status !== 'done' && "text-red-500 font-medium")}>
                                                <Calendar size={12} />
                                                {formatDate(task.dueDate)}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onEditTask?.(task);
                                        }}
                                        className="p-1.5 text-netflix-grey hover:text-white hover:bg-neutral-700 rounded transition-all"
                                        title="Edit Task"
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            deleteTask(task.id);
                                        }}
                                        className="p-1.5 text-netflix-grey hover:text-red-500 hover:bg-red-900/20 rounded transition-all"
                                        title="Delete Task"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
