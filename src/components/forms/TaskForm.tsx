import { useState, useEffect } from 'react';
import { useTaskStore } from '../../store/useTaskStore';
import { X, Calendar as CalendarIcon, RotateCw, Flag, Tag, Clock } from 'lucide-react';
import DatePicker from 'react-datepicker';
import { cn } from '../../lib/utils';
import type { Status, Priority, Recurrence } from '../../types';
import type { Task } from '../../types';

interface TaskFormProps {
    onClose: () => void;
    initialStatus?: Status;
    initialTask?: Task;
}

export function TaskForm({ onClose, initialStatus = 'todo', initialTask }: TaskFormProps) {
    const { addTask, updateTask } = useTaskStore();
    const [title, setTitle] = useState(initialTask?.title || '');
    const [description, setDescription] = useState(initialTask?.description || '');
    const [status, setStatus] = useState<Status>(initialTask?.status || initialStatus);
    const [priority, setPriority] = useState<Priority>(initialTask?.priority || 'medium');
    const [dueDate, setDueDate] = useState<Date | null>(initialTask?.dueDate ? new Date(initialTask.dueDate) : null);
    const [tags, setTags] = useState<string[]>(initialTask?.tags || []);
    const [recurrence, setRecurrence] = useState<Recurrence | undefined>(initialTask?.recurrence);

    // Tag input state
    const [tagInput, setTagInput] = useState('');
    // Recurrence logic local state
    const [showRecurrence, setShowRecurrence] = useState(!!initialTask?.recurrence);
    const [recurrenceType, setRecurrenceType] = useState<Recurrence['type'] | 'none'>((initialTask?.recurrence?.type as any) || 'none');
    const [recurrenceInterval, setRecurrenceInterval] = useState(initialTask?.recurrence?.interval || 1);

    useEffect(() => {
        if (initialTask) {
            setTitle(initialTask.title);
            setDescription(initialTask.description || '');
            setStatus(initialTask.status);
            setPriority(initialTask.priority);
            setDueDate(initialTask.dueDate ? new Date(initialTask.dueDate) : null);
            setTags(initialTask.tags || []);
            setRecurrence(initialTask.recurrence);

            if (initialTask.recurrence) {
                setShowRecurrence(true);
                setRecurrenceType(initialTask.recurrence.type);
                setRecurrenceInterval(initialTask.recurrence.interval);
            } else {
                setShowRecurrence(false);
                setRecurrenceType('none');
            }
        }
    }, [initialTask]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        let recurrenceData: Recurrence | undefined = undefined;

        if (showRecurrence && recurrenceType !== 'none') {
            recurrenceData = {
                type: recurrenceType as Recurrence['type'],
                interval: recurrenceInterval,
                nextDueDate: dueDate ? dueDate.toISOString() : new Date().toISOString()
            };
        }

        const taskData = {
            title,
            description,
            status,
            priority,
            dueDate: dueDate ? dueDate.toISOString() : undefined,
            tags,
            recurrence: recurrenceData,
        };

        if (initialTask) {
            await updateTask(initialTask.id, taskData);
        } else {
            await addTask(taskData);
        }
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-netflix-grey mb-1">Title</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-netflix-dark text-white rounded-md border border-neutral-700 px-3 py-2 focus:outline-none focus:border-netflix-red focus:ring-1 focus:ring-netflix-red transition-all"
                        placeholder="Enter task title"
                        autoFocus
                    />
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-netflix-grey mb-1">Description</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full bg-netflix-dark text-white rounded-md border border-neutral-700 px-3 py-2 h-24 resize-none focus:outline-none focus:border-netflix-red focus:ring-1 focus:ring-netflix-red transition-all"
                        placeholder="Add details about this task..."
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-netflix-grey mb-1">Priority</label>
                        <div className="flex bg-netflix-dark rounded-md border border-neutral-700 p-1">
                            {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => setPriority(p)}
                                    className={cn(
                                        "flex-1 text-sm font-medium py-1.5 rounded transition-all capitalize",
                                        priority === p
                                            ? p === 'high' ? "bg-red-500/20 text-red-500" : p === 'medium' ? "bg-yellow-500/20 text-yellow-500" : "bg-emerald-500/20 text-emerald-500"
                                            : "text-neutral-500 hover:text-white"
                                    )}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-netflix-grey mb-1">Due Date & Time</label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-netflix-grey z-10 pointer-events-none">
                                    <CalendarIcon size={16} />
                                </div>
                                <DatePicker
                                    selected={dueDate}
                                    onChange={(date: Date | null) => {
                                        if (!date) {
                                            setDueDate(null);
                                            return;
                                        }
                                        // Preserve time if exists
                                        const newDate = new Date(date);
                                        if (dueDate) {
                                            newDate.setHours(dueDate.getHours());
                                            newDate.setMinutes(dueDate.getMinutes());
                                        }
                                        setDueDate(newDate);
                                    }}
                                    dateFormat="MMM d, yyyy"
                                    placeholderText="Select date"
                                    className="w-full bg-netflix-dark text-white rounded-md border border-neutral-700 py-2 pl-10 pr-3 focus:outline-none focus:border-netflix-red focus:ring-1 focus:ring-netflix-red transition-all cursor-pointer"
                                    wrapperClassName="w-full"
                                    popperPlacement="bottom-start"
                                    popperClassName="!z-[9999]"
                                />
                            </div>
                            <div className="relative w-32">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-netflix-grey z-10 pointer-events-none">
                                    <Clock size={16} />
                                </div>
                                <DatePicker
                                    selected={dueDate}
                                    onChange={(date: Date | null) => {
                                        if (!date || !dueDate) {
                                            // If no date selected yet, set today with this time
                                            const newDate = date || new Date();
                                            if (!dueDate) {
                                                const today = new Date();
                                                newDate.setFullYear(today.getFullYear(), today.getMonth(), today.getDate());
                                            } else {
                                                // Keep the date, only update time
                                                const current = new Date(dueDate);
                                                newDate.setFullYear(current.getFullYear(), current.getMonth(), current.getDate());
                                            }
                                            setDueDate(newDate);
                                            return;
                                        }
                                        setDueDate(date);
                                    }}
                                    showTimeSelect
                                    showTimeSelectOnly
                                    timeIntervals={30}
                                    timeCaption="Time"
                                    dateFormat="h:mm aa"
                                    placeholderText="Time"
                                    className="w-full bg-netflix-dark text-white rounded-md border border-neutral-700 py-2 pl-10 pr-3 focus:outline-none focus:border-netflix-red focus:ring-1 focus:ring-netflix-red transition-all text-center cursor-pointer"
                                    wrapperClassName="w-full"
                                    popperPlacement="bottom-end"
                                    popperClassName="!z-[9999]"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-neutral-800">
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="recurring"
                            checked={showRecurrence}
                            onChange={(e) => {
                                setShowRecurrence(e.target.checked);
                                if (e.target.checked && recurrenceType === 'none') {
                                    setRecurrenceType('daily'); // Default
                                }
                            }}
                            className="rounded bg-netflix-dark border-neutral-700 text-netflix-red focus:ring-netflix-red accent-netflix-red"
                        />
                        <label htmlFor="recurring" className="text-sm font-medium text-white flex items-center gap-2 cursor-pointer">
                            <RotateCw size={14} /> Recurring Task
                        </label>
                    </div>

                    {showRecurrence && (
                        <div className="grid grid-cols-2 gap-4 pl-6 animate-in slide-in-from-top-2 fade-in duration-200">
                            <div>
                                <label className="block text-xs text-netflix-grey mb-1">Repeat Every</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={recurrenceInterval}
                                    onChange={(e) => setRecurrenceInterval(parseInt(e.target.value) || 1)}
                                    className="w-full bg-netflix-dark text-white rounded-md border border-neutral-700 px-3 py-1.5 text-sm focus:border-netflix-red focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-netflix-grey mb-1">Frequency</label>
                                <select
                                    value={recurrenceType}
                                    onChange={(e) => setRecurrenceType(e.target.value as any)}
                                    className="w-full bg-netflix-dark text-white rounded-md border border-neutral-700 px-3 py-1.5 text-sm focus:border-netflix-red focus:outline-none"
                                >
                                    <option value="daily">Days</option>
                                    <option value="weekly">Weeks</option>
                                    <option value="monthly">Months</option>
                                </select>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-neutral-700">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-netflix-grey hover:text-white transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-6 py-2 bg-netflix-red hover:bg-red-700 text-white text-sm font-bold rounded-md shadow-md shadow-red-900/20 transition-all"
                >
                    {initialTask ? 'Save Changes' : 'Create Task'}
                </button>
            </div>
        </form>
    );
}
