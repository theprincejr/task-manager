import { LayoutDashboard, Calendar, Settings, CheckSquare } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { AppView } from '../../types/view';

interface SidebarProps {
    currentView: AppView;
    onNavigate: (view: AppView) => void;
    onAddTask: () => void;
}

export function Sidebar({ currentView, onNavigate, onAddTask }: SidebarProps) {
    const navItems: { icon: any; label: string; id: AppView }[] = [
        { icon: LayoutDashboard, label: 'Board', id: 'board' },
        { icon: CheckSquare, label: 'My Tasks', id: 'tasks' },
        { icon: Calendar, label: 'Calendar', id: 'calendar' },
        { icon: Settings, label: 'Settings', id: 'settings' },
    ];

    return (
        <aside className="w-64 h-screen fixed left-0 top-0 bg-netflix-black/90 backdrop-blur-md border-r border-netflix-dark z-50 hidden md:flex flex-col">
            <div className="p-6 flex items-center gap-2">
                <div className="w-8 h-8 bg-netflix-red rounded-md flex items-center justify-center font-bold text-white">TM</div>
                <h1 className="text-xl font-bold tracking-tight text-netflix-red">NETTASK</h1>
            </div>

            <div className="px-4 mb-2">
                <button
                    onClick={onAddTask}
                    className="w-full py-3 bg-netflix-red text-white font-bold rounded-md hover:bg-red-700 transition-colors shadow-lg shadow-red-900/20 flex items-center justify-center gap-2"
                >
                    <span className="text-xl leading-none">+</span> Create Task
                </button>
            </div>

            <nav className="flex-1 px-4 py-2 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onNavigate(item.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200",
                            currentView === item.id
                                ? "bg-netflix-dark text-white border-l-4 border-netflix-red"
                                : "text-netflix-grey hover:text-white hover:bg-netflix-dark/50"
                        )}
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-netflix-dark">
                <div className="flex items-center gap-3 px-4 py-3">
                    <div className="w-8 h-8 rounded-full bg-netflix-dark flex items-center justify-center text-xs">U</div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-white">User</span>
                        <span className="text-xs text-netflix-grey">Free Plan</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
