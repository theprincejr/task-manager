import { Droppable } from '@hello-pangea/dnd';
import type { Column as ColumnType, Task } from '../../types';
import { TaskCard } from './TaskCard';
import { cn } from '../../lib/utils';
import { Plus } from 'lucide-react';

interface ColumnProps {
    column: ColumnType;
    tasks: Task[];
    onAddTask: (status: ColumnType['id']) => void;
    onEditTask: (task: Task) => void;
}

export function Column({ column, tasks, onAddTask, onEditTask }: ColumnProps) {
    return (
        <div className="flex flex-col w-full md:w-[350px] shrink-0">
            <div className="flex items-center justify-between mb-4 px-1">
                <h2 className="font-semibold text-netflix-grey uppercase tracking-wider text-sm">
                    {column.title} <span className="text-neutral-600 ml-2">{tasks.length}</span>
                </h2>
                <button
                    onClick={() => onAddTask(column.id)}
                    className="text-neutral-500 hover:text-white transition-colors"
                >
                    <Plus size={18} />
                </button>
            </div>

            <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={cn(
                            "flex-1 bg-netflix-black/30 rounded-lg p-2 min-h-[500px] transition-colors",
                            snapshot.isDraggingOver && "bg-netflix-dark/30"
                        )}
                    >
                        {tasks.map((task, index) => (
                            <TaskCard key={task.id} task={task} index={index} onClick={() => onEditTask(task)} />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
}
