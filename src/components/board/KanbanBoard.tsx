import { DragDropContext, type DropResult } from '@hello-pangea/dnd';
import { useTaskStore } from '../../store/useTaskStore';
import { Column } from './Column';
import type { ColumnId, Status, Task } from '../../types';

interface KanbanBoardProps {
    onAddTask?: (status: Status) => void;
    onEditTask?: (task: Task) => void;
}

export function KanbanBoard({ onAddTask, onEditTask }: KanbanBoardProps) {
    const { tasks, moveTask } = useTaskStore();

    const columns: { id: ColumnId; title: string }[] = [
        { id: 'todo', title: 'To Do' },
        { id: 'in-progress', title: 'In Progress' },
        { id: 'done', title: 'Completed' },
    ];

    const handleDragEnd = (result: DropResult) => {
        const { destination, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === result.source.droppableId &&
            destination.index === result.source.index
        ) {
            return;
        }

        const newStatus = destination.droppableId as Status;
        moveTask(draggableId, newStatus);
    };

    return (
        <div className="h-full overflow-x-auto">
            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="flex gap-6 min-w-full pb-4">
                    {columns.map((col) => {
                        const colTasks = tasks.filter((t) => t.status === col.id);
                        return (
                            <Column
                                key={col.id}
                                column={col}
                                tasks={colTasks}
                                onAddTask={onAddTask || (() => { })}
                                onEditTask={onEditTask || (() => { })}
                            />
                        );
                    })}
                </div>
            </DragDropContext>
        </div>
    );
}
