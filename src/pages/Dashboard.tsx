import { Link } from "react-router-dom";
import {
    CurrencyDollarIcon,
    ShoppingBagIcon,
    UserGroupIcon,
    ExclamationTriangleIcon,
    PlusIcon,
    CubeIcon,
    UserPlusIcon,
    ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import StatCard from "../components/StatCard";

const RECENT_SALES = [
    { id: "#1042", customer: "Walk-in Customer", items: 3, total: 14.75, method: "Cash",   time: "2 min ago",   status: "completed" },
    { id: "#1041", customer: "Sarah Johnson",    items: 2, total: 9.25,  method: "Card",   time: "18 min ago",  status: "completed" },
    { id: "#1040", customer: "Walk-in Customer", items: 5, total: 22.00, method: "Cash",   time: "35 min ago",  status: "completed" },
    { id: "#1039", customer: "Mike Chen",        items: 1, total: 5.50,  method: "Card",   time: "1 hr ago",    status: "completed" },
    { id: "#1038", customer: "Walk-in Customer", items: 4, total: 17.50, method: "Split",  time: "1.5 hrs ago", status: "completed" },
];

const QUICK_ACTIONS = [
    { label: "New Sale",      icon: ShoppingBagIcon, href: "/pos",       gradient: "from-indigo-500 to-purple-600" },
    { label: "Add Product",   icon: CubeIcon,        href: "/products",  gradient: "from-emerald-500 to-teal-600" },
    { label: "Add Customer",  icon: UserPlusIcon,    href: "/customers", gradient: "from-amber-500 to-orange-600" },
    { label: "View Reports",  icon: CurrencyDollarIcon, href: "/reports",gradient: "from-rose-500 to-pink-600" },
];

export default function Dashboard() {
    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
    });

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-display font-bold text-3xl tracking-tight text-foreground">
                        Good {getGreeting()}, Admin 👋
                    </h1>
                    <p className="mt-1 text-foreground-muted">{today}</p>
                </div>
                <Link
                    to="/pos"
                    className="self-start sm:self-auto flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-primary transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.97]"
                    style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}
                >
                    <PlusIcon className="h-5 w-5" />
                    New Sale
                </Link>
            </div>

            {/* Stat Cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Revenue"
                    value="$45,231"
                    change="+20.1%"
                    trend="up"
                    icon={CurrencyDollarIcon}
                    gradient="linear-gradient(135deg, #6366f1, #818cf8)"
                />
                <StatCard
                    title="Total Sales"
                    value="2,350"
                    change="+18.1%"
                    trend="up"
                    icon={ShoppingBagIcon}
                    gradient="linear-gradient(135deg, #10b981, #34d399)"
                />
                <StatCard
                    title="Active Customers"
                    value="573"
                    change="+19%"
                    trend="up"
                    icon={UserGroupIcon}
                    gradient="linear-gradient(135deg, #f59e0b, #fbbf24)"
                />
                <StatCard
                    title="Low Stock Items"
                    value="12"
                    change="-4 items"
                    trend="down"
                    icon={ExclamationTriangleIcon}
                    gradient="linear-gradient(135deg, #ef4444, #f87171)"
                />
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="font-display font-semibold text-foreground mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {QUICK_ACTIONS.map((action) => {
                        const Icon = action.icon;
                        return (
                            <Link
                                key={action.label}
                                to={action.href}
                                className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-border bg-surface shadow-sm text-center transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group"
                            >
                                <div
                                    className={`h-12 w-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-110 duration-300`}
                                >
                                    <Icon className="h-6 w-6" />
                                </div>
                                <span className="text-sm font-semibold text-foreground">{action.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Recent Sales */}
            <div className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                    <div>
                        <h2 className="font-display font-semibold text-foreground">Recent Transactions</h2>
                        <p className="text-xs text-foreground-muted mt-0.5">Today's completed orders</p>
                    </div>
                    <Link
                        to="/reports"
                        className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80"
                        style={{ color: "var(--primary)" }}
                    >
                        View All
                        <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                    </Link>
                </div>

                <div className="divide-y divide-border">
                    {RECENT_SALES.map((sale) => (
                        <div key={sale.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-surface-hover transition-colors">
                            {/* Order badge */}
                            <div className="h-9 w-9 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold"
                                style={{ background: "var(--primary-subtle)", color: "var(--primary)" }}>
                                {sale.id.slice(1)}
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-foreground truncate">{sale.customer}</p>
                                <p className="text-xs text-foreground-muted">{sale.items} items · {sale.time}</p>
                            </div>

                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                sale.method === "Cash" ? "bg-emerald-50 text-emerald-700"
                                : sale.method === "Card" ? "bg-indigo-50 text-indigo-700"
                                : "bg-amber-50 text-amber-700"
                            }`}>
                                {sale.method}
                            </span>

                            <p className="text-sm font-bold text-foreground text-right min-w-[60px]">
                                ${sale.total.toFixed(2)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "morning";
    if (hour < 17) return "afternoon";
    return "evening";
}
