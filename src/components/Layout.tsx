import React, { useState } from 'react';
import { LayoutDashboard, Activity, FileText, Menu, X, Heart } from 'lucide-react';
import clsx from 'clsx';

interface LayoutProps {
    children: React.ReactNode;
    activeTab: 'dashboard' | 'timeline' | 'records';
    onTabChange: (tab: 'dashboard' | 'timeline' | 'records') => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'timeline', label: 'Timeline', icon: Activity },
        { id: 'records', label: 'Records', icon: FileText },
    ] as const;

    return (
        <div className="flex min-h-screen bg-background text-text-primary font-sans">
            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-surface border-b border-border flex items-center justify-between px-4 z-50">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                        <Heart size={20} fill="currentColor" />
                    </div>
                    <span className="font-bold text-lg">HealthOne</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-text-secondary">
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Sidebar */}
            <aside
                className={clsx(
                    "fixed lg:static inset-y-0 left-0 z-40 w-64 bg-surface border-r border-border transform transition-transform duration-200 ease-in-out lg:transform-none",
                    isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="h-full flex flex-col">
                    <div className="h-16 flex items-center gap-2 px-6 border-b border-border">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                            <Heart size={20} fill="currentColor" />
                        </div>
                        <span className="font-bold text-xl tracking-tight">HealthOne</span>
                    </div>

                    <nav className="flex-1 p-4 space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        onTabChange(item.id);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={clsx(
                                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium",
                                        isActive
                                            ? "bg-primary-light text-primary"
                                            : "text-text-secondary hover:bg-background hover:text-text-primary"
                                    )}
                                >
                                    <Icon size={20} />
                                    {item.label}
                                </button>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-border">
                        <div className="flex items-center gap-3 px-4 py-3">
                            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold">
                                SJ
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">Sarah Jones</p>
                                <p className="text-xs text-text-secondary truncate">Patient ID: pat-1</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-30 lg:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Main Content */}
            <main className="flex-1 pt-16 lg:pt-0 overflow-y-auto h-screen">
                <div className="container py-8 max-w-5xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};
