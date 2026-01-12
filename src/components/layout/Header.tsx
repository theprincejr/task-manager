import { Search, Bell } from 'lucide-react';

export function Header() {
    return (
        <header className="h-16 border-b border-netflix-dark bg-netflix-black/50 backdrop-blur-sm sticky top-0 z-40 flex items-center justify-between px-6 md:px-8">
            <div className="md:hidden">
                {/* Mobile menu trigger would go here */}
                <span className="font-bold text-netflix-red">NETTASK</span>
            </div>

            <div className="flex-1 hidden md:flex items-center max-w-md ml-4">
                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-netflix-grey" size={18} />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="w-full bg-netflix-dark text-white pl-10 pr-4 py-2 rounded-full border border-transparent focus:border-netflix-grey focus:outline-none transition-all text-sm placeholder:text-neutral-600"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 text-netflix-grey hover:text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-netflix-red rounded-full"></span>
                </button>
            </div>
        </header>
    );
}
