import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import type { Role } from '../../types/auth';
import {
    LayoutDashboard,
    FileText,
    Award,
    CheckSquare,
    FolderOpen,
    Users,
    Briefcase,
    UserCheck,
    BellRing,
    Settings,
    LogOut,
    Building
} from 'lucide-react';
import clsx from 'clsx';
import { useEffect, useState } from 'react';

// Define navigations based on role requirements
interface NavItem {
    name: string;
    href: string;
    icon: React.ElementType;
    roles: Role[];
}

const navigations: NavItem[] = [
    // Admin only
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, roles: ['admin'] },
    { name: 'Companies', href: '/admin/companies', icon: Building, roles: ['admin'] },
    { name: 'Users', href: '/admin/users', icon: Users, roles: ['admin'] },
    { name: 'Requests', href: '/admin/requests', icon: BellRing, roles: ['admin'] },

    // Declarants & Certification
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['director', 'senior', 'declarant', 'certification'] },
    { name: 'Declarations', href: '/declarations', icon: FileText, roles: ['director', 'senior', 'declarant'] },
    { name: 'Certificates', href: '/certificates', icon: Award, roles: ['director', 'senior', 'declarant', 'certification'] },
    { name: 'Tasks', href: '/tasks', icon: CheckSquare, roles: ['director', 'senior', 'declarant', 'certification'] },
    { name: 'Documents', href: '/documents', icon: FolderOpen, roles: ['director', 'senior', 'declarant', 'certification'] },
    { name: 'Clients', href: '/clients', icon: Users, roles: ['director', 'senior', 'declarant', 'certification'] },
    { name: 'Partners', href: '/partners', icon: Briefcase, roles: ['director', 'senior', 'declarant', 'certification'] },

    // Directors and Seniors only
    { name: 'My Employees', href: '/employees', icon: UserCheck, roles: ['director', 'senior'] },
    { name: 'Requests', href: '/requests', icon: BellRing, roles: ['director'] },

    // Settings
    { name: 'Settings', href: '/settings', icon: Settings, roles: ['director', 'senior', 'declarant', 'certification'] },
];

export function Sidebar() {
    const { user, logout } = useAuthStore();
    const [appName, setAppName] = useState('CRM System');

    useEffect(() => {
        fetch('/config.json')
            .then(res => res.json())
            .then(data => {
                if (data.appName) setAppName(data.appName);
            })
            .catch(console.error);
    }, []);

    if (!user) return null;

    const allowedNavs = navigations.filter(nav => nav.roles.includes(user.role));

    return (
        <aside className="w-64 bg-white border-r border-surface-200 flex flex-col h-full shadow-sm">
            {/* Logo/Brand Area */}
            <div className="h-20 flex px-6 items-center flex-shrink-0">
                <div className="flex bg-primary-50 p-2 rounded-xl text-primary-600 mr-3 shadow-inner">
                    {/* Mock logo, ideally comes from config as well */}
                    <Building className="h-6 w-6" />
                </div>
                <span className="text-xl font-bold tracking-tight text-surface-900">{appName}</span>
            </div>

            {/* User Profile Area (Top of menu, per requirements) */}
            <div className="px-6 py-6 flex flex-col items-center border-b border-surface-100">
                <div className="relative">
                    <img
                        className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-md"
                        src={user.avatarUrl || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.fullName) + "&background=random"}
                        alt=""
                    />
                    <span className="absolute bottom-0 right-1 block h-4 w-4 rounded-full bg-green-400 ring-2 ring-white" />
                </div>
                <div className="mt-4 text-center">
                    <p className="text-sm font-semibold text-gray-900">{user.fullName}</p>
                    <p className="text-xs font-medium text-gray-500 mt-0.5">{user.phone}</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                {allowedNavs.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.href}
                        className={({ isActive }) =>
                            clsx(
                                isActive
                                    ? 'bg-primary-50 text-primary-600 font-semibold shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                                'group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200'
                            )
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon
                                    className={clsx(
                                        isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-500',
                                        'mr-3 flex-shrink-0 h-5 w-5 transition-colors duration-200'
                                    )}
                                    aria-hidden="true"
                                />
                                {item.name}
                                {/* Visual indicator for active item */}
                                {isActive && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600" />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Logout button at bottom */}
            <div className="p-4 border-t border-surface-200 flex-shrink-0">
                <button
                    onClick={logout}
                    className="group flex w-full items-center px-3 py-2.5 text-sm font-medium rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
                >
                    <LogOut className="mr-3 flex-shrink-0 h-5 w-5 text-red-500 group-hover:text-red-600" />
                    Logout
                </button>
            </div>
        </aside>
    );
}
