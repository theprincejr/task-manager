import { Construction, Calendar as CalendarIcon, ListTodo } from 'lucide-react';


export function PlaceholderView({ title, icon: Icon, message }: { title: string, icon: any, message: string }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-netflix-dark p-6 rounded-full mb-6 animate-pulse">
                <Icon size={48} className="text-netflix-red" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
            <p className="text-netflix-grey max-w-md">{message}</p>
        </div>
    );
}

export function CalendarView() {
    return <PlaceholderView
        title="Calendar"
        icon={CalendarIcon}
        message="Visualize your deadlines and schedule with the upcoming calendar view."
    />;
}

export function SettingsView() {
    return <PlaceholderView
        title="Settings"
        icon={Construction}
        message="Configure your preferences, account settings, and workspace options."
    />;
}
