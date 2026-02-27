import { Bell, Volume2, Search, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../../store/auth';

export function Header() {
    const { user } = useAuthStore();
    const [isSoundEnabled, setIsSoundEnabled] = useState(true);
    const hasUnreadNotifications = true; // Hardcoded default for reference UI

    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-surface-200 flex items-center justify-between px-8 sticky top-0 z-10 glass">
            {/* Search Bar - styled like the reference design */}
            <div className="flex-1 max-w-2xl relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl leading-5 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
                    placeholder="Search by name, declaration, etc."
                />
            </div>

            {/* Right side controls */}
            <div className="ml-4 flex items-center space-x-6">

                {/* Date Display (optional but present in reference) */}
                <div className="hidden md:block text-sm text-gray-500 font-medium">
                    {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>

                <div className="flex items-center space-x-3">
                    {/* Sound Toggle */}
                    <button
                        onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                        className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                        title={isSoundEnabled ? "Mute sounds" : "Unmute sounds"}
                    >
                        {isSoundEnabled ? (
                            <Volume2 className="h-5 w-5" />
                        ) : (
                            <VolumeX className="h-5 w-5 text-gray-400" />
                        )}
                    </button>

                    {/* Notifications */}
                    <button
                        className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 relative"
                    >
                        <Bell className="h-5 w-5" />
                        {hasUnreadNotifications && (
                            <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-blue-500 ring-2 ring-white" />
                        )}
                    </button>
                </div>

                {/* User Profile Mini */}
                {user && (
                    <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                        <div className="flex flex-col text-right hidden sm:block">
                            <span className="text-sm font-semibold text-gray-900">{user.fullName}</span>
                            <span className="text-xs text-gray-500 capitalize">{user.role}</span>
                        </div>
                        <img
                            className="h-10 w-10 rounded-full object-cover border-2 border-primary-100"
                            src={user.avatarUrl || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.fullName) + "&background=eff6ff&color=3b82f6"}
                            alt={user.fullName}
                        />
                    </div>
                )}
            </div>
        </header>
    );
}
