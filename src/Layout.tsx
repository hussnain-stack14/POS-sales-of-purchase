import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

export default function Layout() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const location = useLocation();

    // POS terminal gets a special layout: collapsed sidebar, no padding wrapper
    const isPOS = location.pathname === "/pos";

    // Auto-collapse sidebar on POS page
    const effectivelyCollapsed = isPOS ? true : sidebarCollapsed;
    const sidebarWidth = effectivelyCollapsed ? 72 : 240;

    return (
        <div className="min-h-screen bg-background text-foreground flex" style={{ height: "100dvh" }}>
            <Sidebar
                collapsed={effectivelyCollapsed}
                onToggle={() => setSidebarCollapsed(prev => !prev)}
            />

            <main
                className="flex-1 flex flex-col min-w-0 transition-all duration-300"
                style={{ marginLeft: `${sidebarWidth}px` }}
            >
                {!isPOS && <TopBar />}

                <div className={`flex-1 overflow-auto ${isPOS ? "" : "p-6 animate-fade-in"}`}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
