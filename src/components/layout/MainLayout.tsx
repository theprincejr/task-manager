import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import type { AppView } from '../../types/view';

interface MainLayoutProps {
    children: ReactNode;
    currentView: AppView;
    onNavigate: (view: AppView) => void;
    onAddTask: () => void;
}

export function MainLayout({ children, currentView, onNavigate, onAddTask }: MainLayoutProps) {
    return (
        <div className="min-h-screen bg-netflix-black text-netflix-white font-sans selection:bg-netflix-red selection:text-white">
            <Sidebar currentView={currentView} onNavigate={onNavigate} onAddTask={onAddTask} />
            <div className="md:ml-64 flex flex-col min-h-screen">
                <Header />
                <main className="flex-1 p-6 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}
