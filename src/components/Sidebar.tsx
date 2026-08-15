import { Link, useLocation } from "react-router-dom";
import {
    Squares2X2Icon,
    ShoppingCartIcon,
    CubeIcon,
    UsersIcon,
    ChartBarIcon,
    Cog6ToothIcon,
    ArrowRightOnRectangleIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { ShoppingCartIcon as ShoppingCartSolid } from "@heroicons/react/24/solid";

const navigation = [
    { name: "Dashboard", href: "/", icon: Squares2X2Icon, emoji: "📊" },
    { name: "POS Terminal", href: "/pos", icon: ShoppingCartIcon, emoji: "🖥️" },
    { name: "Products", href: "/products", icon: CubeIcon, emoji: "📦" },
    { name: "Customers", href: "/customers", icon: UsersIcon, emoji: "👥" },
    { name: "Reports", href: "/reports", icon: ChartBarIcon, emoji: "📈" },
    { name: "Settings", href: "/settings", icon: Cog6ToothIcon, emoji: "⚙️" },
];

interface SidebarProps {
    collapsed: boolean;
    onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
    const location = useLocation();
    const pathname = location.pathname;

    return (
        <aside
            className="fixed left-0 top-0 z-40 h-screen flex flex-col transition-all duration-300 ease-in-out"
            style={{
                width: collapsed ? "72px" : "240px",
                background: "var(--sidebar-bg)",
            }}
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5 overflow-hidden">
                <div
                    className="flex-shrink-0 h-9 w-9 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-primary"
                    style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}
                >
                    <ShoppingCartSolid className="h-5 w-5" />
                </div>
                {!collapsed && (
                    <div className="animate-fade-in overflow-hidden">
                        <p className="font-display font-bold text-white text-base leading-tight tracking-tight whitespace-nowrap">POS Pro</p>
                        <p className="text-xs text-white/40 whitespace-nowrap">Point of Sale</p>
                    </div>
                )}
            </div>

            {/* Toggle Button */}
            <button
                onClick={onToggle}
                className="absolute -right-3 top-16 z-50 h-6 w-6 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: "var(--primary)", border: "2px solid var(--sidebar-bg)" }}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
                {collapsed
                    ? <ChevronRightIcon className="h-3 w-3 text-white" />
                    : <ChevronLeftIcon className="h-3 w-3 text-white" />
                }
            </button>

            {/* Navigation */}
            <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto overflow-x-hidden">
                {!collapsed && (
                    <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest text-white/25 whitespace-nowrap animate-fade-in">
                        Menu
                    </p>
                )}
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            to={item.href}
                            title={collapsed ? item.name : undefined}
                            className={`
                                group relative flex items-center gap-3 rounded-xl px-3 py-2.5
                                text-sm font-medium transition-all duration-200 overflow-hidden
                                ${isActive
                                    ? "text-white"
                                    : "text-white/50 hover:text-white/90"
                                }
                            `}
                            style={isActive
                                ? { background: "var(--sidebar-item-active)", boxShadow: "inset 0 0 0 1px rgba(99,102,241,0.3)" }
                                : undefined
                            }
                            onMouseEnter={e => {
                                if (!isActive) (e.currentTarget as HTMLElement).style.background = "var(--sidebar-item-hover)";
                            }}
                            onMouseLeave={e => {
                                if (!isActive) (e.currentTarget as HTMLElement).style.background = "";
                            }}
                        >
                            {/* Active indicator */}
                            {isActive && (
                                <span
                                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full"
                                    style={{ background: "var(--primary)" }}
                                />
                            )}

                            <Icon className={`h-5 w-5 flex-shrink-0 transition-colors ${isActive ? "text-primary" : "text-white/40 group-hover:text-white/70"}`} />

                            {!collapsed && (
                                <span className="animate-fade-in whitespace-nowrap">{item.name}</span>
                            )}

                            {/* Tooltip when collapsed */}
                            {collapsed && (
                                <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity z-50 shadow-lg"
                                    style={{ background: "rgba(15,23,42,0.95)", border: "1px solid rgba(255,255,255,0.1)" }}>
                                    {item.name}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Cashier Section */}
            <div className="border-t border-white/5 p-3 space-y-1">
                {!collapsed && (
                    <div className="flex items-center gap-3 px-2 py-2 rounded-xl mb-1 animate-fade-in"
                        style={{ background: "var(--sidebar-item-hover)" }}>
                        <div className="h-8 w-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-white"
                            style={{ background: "linear-gradient(135deg, var(--primary), var(--accent-sky))" }}>
                            A
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-white text-sm font-medium leading-tight whitespace-nowrap">Admin User</p>
                            <p className="text-white/35 text-xs whitespace-nowrap">Cashier</p>
                        </div>
                    </div>
                )}

                {collapsed && (
                    <div className="flex justify-center py-1">
                        <div className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                            style={{ background: "linear-gradient(135deg, var(--primary), var(--accent-sky))" }}>
                            A
                        </div>
                    </div>
                )}

                <button
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/40 transition-all duration-200 hover:text-red-400 overflow-hidden"
                    style={{ background: "transparent" }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.08)"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
                >
                    <ArrowRightOnRectangleIcon className="h-5 w-5 flex-shrink-0" />
                    {!collapsed && <span className="animate-fade-in whitespace-nowrap">Logout</span>}
                </button>
            </div>
        </aside>
    );
}
