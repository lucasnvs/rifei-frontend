import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { WineraLogotype } from './icons';

export interface SidebarItem {
    id: string;
    label: string;
    icon: JSX.Element;
    path: string;
}

export interface SidebarGroup {
    title: string;
    items: SidebarItem[];
}

interface SidebarProps {
    groups: SidebarGroup[];
    isMobileMenuOpen: boolean;
    onCloseMobileMenu: () => void;
}

export default function Sidebar({
    groups,
    isMobileMenuOpen,
    onCloseMobileMenu,
}: SidebarProps) {
    return (
        <>
            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                    onClick={onCloseMobileMenu}
                />
            )}

            {/* Mobile Sidebar Drawer */}
            <aside
                className={`fixed top-0 left-0 bottom-0 w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 md:hidden overflow-y-auto ${
                    isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="p-4 border-b border-blue-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <WineraLogotype className="h-8 w-auto" />
                    </div>
                    <button
                        onClick={onCloseMobileMenu}
                        className="p-2 text-blue-900 active:bg-blue-100 rounded-lg transition-colors"
                        aria-label="Fechar menu"
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="p-4">
                    {groups.map((group, groupIndex) => (
                        <div key={groupIndex} className={groupIndex > 0 ? 'mt-6' : ''}>
                            <h3 className="px-2 text-xs font-semibold text-blue-700 uppercase tracking-wider mb-2">
                                {group.title}
                            </h3>
                            <div className="space-y-1">
                                {group.items.map((item) => (
                                    <NavLink
                                        key={item.id}
                                        to={item.path}
                                        onClick={onCloseMobileMenu}
                                        end={item.path === '/app'}
                                        className={({ isActive }) =>
                                            `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                                                isActive
                                                    ? 'bg-blue-200 text-blue-600'
                                                    : 'text-gray-400 hover:bg-gray-200 hover:text-gray-500'
                                            }`
                                        }
                                    >
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>
            </aside>

            {/* Desktop Sidebar - Hidden on mobile, visible on desktop */}
            <aside className="hidden md:block w-64 bg-white border-r border-blue-200 shadow-sm overflow-y-auto">
                <nav className="p-4">
                    {groups.map((group, groupIndex) => (
                        <div key={groupIndex} className={groupIndex > 0 ? 'mt-6' : ''}>
                            <h3 className="px-2 text-xs font-semibold text-blue-700 uppercase tracking-wider mb-2">
                                {group.title}
                            </h3>
                            <div className="space-y-1">
                                {group.items.map((item) => (
                                    <NavLink
                                        key={item.id}
                                        to={item.path}
                                        end={item.path === '/app'}
                                        className={({ isActive }) =>
                                            `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                                                isActive
                                                    ? 'bg-blue-200 text-blue-600'
                                                    : 'text-gray-400 hover:bg-gray-200 hover:text-gray-500'
                                            }`
                                        }
                                    >
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>
            </aside>
        </>
    );
}
