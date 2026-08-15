import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
    BellIcon,
    QuestionMarkCircleIcon,
    MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
    "/":         { title: "Dashboard", subtitle: "Overview of your store performance" },
    "/pos":      { title: "POS Terminal", subtitle: "New Sale" },
    "/products": { title: "Products", subtitle: "Manage inventory & pricing" },
    "/customers":{ title: "Customers", subtitle: "Loyalty & customer management" },
    "/reports":  { title: "Reports", subtitle: "Analytics & sales insights" },
    "/settings": { title: "Settings", subtitle: "System configuration" },
};

export default function TopBar() {
    const location = useLocation();
    const [time, setTime] = useState(new Date());
    const { title, subtitle } = pageTitles[location.pathname] ?? { title: "POS Pro", subtitle: "" };

    useEffect(() => {
        const id = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    const formattedDate = time.toLocaleDateString("en-US", {
        weekday: "short", month: "short", day: "numeric",
    });
    const formattedTime = time.toLocaleTimeString("en-US", {
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
    });

    return (
        <header
            className="sticky top-0 z-30 flex items-center justify-between px-6 py-3 border-b border-border"
            style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
            }}
        >
            {/* Left: Page title */}
            <div className="animate-fade-in">
                <h1 className="font-display font-bold text-foreground text-lg leading-tight">{title}</h1>
                <p className="text-xs text-foreground-muted">{subtitle}</p>
            </div>

            {/* Right: Clock + Actions */}
            <div className="flex items-center gap-3">
                {/* Clock */}
                <div className="hidden sm:flex flex-col items-end mr-2">
                    <span className="text-sm font-semibold text-foreground tabular-nums">{formattedTime}</span>
                    <span className="text-xs text-foreground-muted">{formattedDate}</span>
                </div>

                {/* Search */}
                <button className="hidden md:flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground-muted transition-all duration-200 hover:border-primary hover:text-foreground hover:bg-surface min-w-[180px]">
                    <MagnifyingGlassIcon className="h-4 w-4" />
                    <span>Quick search...</span>
                    <kbd className="ml-auto text-xs bg-border rounded px-1.5 py-0.5 font-mono">⌘K</kbd>
                </button>

                {/* Notifications */}
                <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground-muted transition-all duration-200 hover:border-primary hover:text-primary hover:bg-primary-subtle">
                    <BellIcon className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-accent-rose animate-pulse-dot" />
                </button>

                {/* Help */}
                <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground-muted transition-all duration-200 hover:border-primary hover:text-primary hover:bg-primary-subtle">
                    <QuestionMarkCircleIcon className="h-5 w-5" />
                </button>

                {/* Avatar */}
                <div className="flex items-center gap-2 pl-2 border-l border-border">
                    <div
                        className="h-9 w-9 rounded-xl flex items-center justify-center text-sm font-bold text-white cursor-pointer transition-transform hover:scale-105 shadow-primary"
                        style={{ background: "linear-gradient(135deg, var(--primary), var(--accent-sky))" }}
                    >
                        A
                    </div>
                </div>
            </div>
        </header>
    );
}
