import {
    CurrencyDollarIcon,
    ArrowUpIcon,
    CalendarIcon,
    ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";

const KPI = [
    { label: "Gross Revenue",    value: "$45,231", change: "+20.1%", up: true,  gradient: "from-indigo-500 to-purple-600" },
    { label: "Orders This Month",value: "2,350",   change: "+18.1%", up: true,  gradient: "from-emerald-500 to-teal-600" },
    { label: "Avg Order Value",  value: "$19.25",  change: "+4.3%",  up: true,  gradient: "from-amber-500 to-orange-600" },
    { label: "Refunds",          value: "$1,204",  change: "-2.1%",  up: false, gradient: "from-rose-500 to-pink-600" },
];

const CHART_PLACEHOLDERS = [
    { title: "Revenue Over Time",     subtitle: "Daily sales for the past 30 days",        height: "h-48" },
    { title: "Top Selling Products",  subtitle: "Items ranked by revenue",                  height: "h-48" },
    { title: "Sales by Category",     subtitle: "Revenue breakdown per product category",   height: "h-48" },
    { title: "Customer Activity",     subtitle: "New vs returning customers",               height: "h-48" },
];

export default function ReportsPage() {
    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-display font-bold text-2xl tracking-tight text-foreground">Sales Reports</h1>
                    <p className="text-sm text-foreground-muted mt-0.5">Analytics and performance insights.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground hover:bg-surface-hover transition-colors">
                        <CalendarIcon className="h-4 w-4 text-foreground-muted" />
                        Last 30 Days
                    </button>
                    <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-primary transition-all hover:-translate-y-0.5 active:scale-[0.97]"
                        style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}>
                        <ArrowDownTrayIcon className="h-4 w-4" />
                        Export
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {KPI.map(k => (
                    <div key={k.label} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${k.gradient} p-6 text-white shadow-md`}>
                        <p className="text-sm font-medium text-white/70">{k.label}</p>
                        <p className="mt-2 font-display font-bold text-3xl">{k.value}</p>
                        <div className={`mt-3 flex items-center gap-1 text-sm font-medium ${k.up ? "text-white/90" : "text-white/70"}`}>
                            <ArrowUpIcon className={`h-4 w-4 transition-transform ${!k.up ? "rotate-180" : ""}`} />
                            {k.change} vs last month
                        </div>
                        <div className="absolute -bottom-4 -right-4 h-20 w-20 rounded-full bg-white/10" />
                    </div>
                ))}
            </div>

            {/* Chart Grid */}
            <div className="grid gap-6 sm:grid-cols-2">
                {CHART_PLACEHOLDERS.map(c => (
                    <div key={c.title} className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-border">
                            <h2 className="font-display font-semibold text-foreground">{c.title}</h2>
                            <p className="text-xs text-foreground-muted mt-0.5">{c.subtitle}</p>
                        </div>
                        <div className={`${c.height} flex flex-col items-center justify-center gap-3 m-4 rounded-xl border-2 border-dashed border-slate-200`}
                            style={{ background: "var(--background)" }}>
                            <div className="h-10 w-10 rounded-xl flex items-center justify-center"
                                style={{ background: "var(--primary-subtle)" }}>
                                <CurrencyDollarIcon className="h-6 w-6" style={{ color: "var(--primary)" }} />
                            </div>
                            <div className="text-center">
                                <p className="text-sm font-semibold text-foreground">Chart Coming Soon</p>
                                <p className="text-xs text-foreground-muted mt-0.5">Connect your analytics provider</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
