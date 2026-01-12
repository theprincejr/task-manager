import { Draggable } from '@hello-pangea/dnd';
import { Clock, Tag } from 'lucide-react';
import type { Task } from '../../types';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';

interface TaskCardProps {
    task: Task;
    index: number;
    onClick: () => void;
}

export function TaskCard({ task, index, onClick }: TaskCardProps) {
    const priorityColor = {
        low: 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30',
        medium: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
        high: 'bg-red-500/20 text-red-500 border-red-500/30',
    };

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    onClick={onClick}
                    className={cn(
                        "group bg-netflix-dark p-4 rounded-lg border border-transparent hover:border-neutral-600 transition-all cursor-grab active:cursor-grabbing relative",
                        snapshot.isDragging && "shadow-xl border-netflix-red/50 rotate-2 z-50 bg-neutral-900"
                    )}
                >
                    <div className="flex justify-between items-start mb-2">
                        <span className={cn("text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-wider border", priorityColor[task.priority])}>
                            {task.priority}
                        </span>
                    </div>

                    <h3 className="text-sm font-medium text-white mb-1 group-hover:text-netflix-red transition-colors">
                        {task.title}
                    </h3>

                    {task.description && (
                        <p className="text-xs text-netflix-grey line-clamp-2 mb-3">
                            {task.description}
                        </p>
                    )}

                    <div className="flex items-center justify-between text-xs text-netflix-grey mt-3">
                        <div className="flex items-center gap-3">
                            {task.dueDate && (
                                <div className="flex items-center gap-1">
                                    <Clock size={12} />
                                    <span>{format(new Date(task.dueDate), 'MMM d')}</span>
                                </div>
                            )}
                        </div>
                        {task.tags.length > 0 && (
                            <div className="flex items-center gap-1">
                                <Tag size={12} />
                                <span>{task.tags.length}</span>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </Draggable>
    );
}
