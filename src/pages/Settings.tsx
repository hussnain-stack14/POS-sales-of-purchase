import {
    BuildingStorefrontIcon,
    ReceiptPercentIcon,
    BellIcon,
    PrinterIcon,
    ShieldCheckIcon,
    ChevronRightIcon,
} from "@heroicons/react/24/outline";

const SECTIONS = [
    {
        title: "Store Information",
        icon: BuildingStorefrontIcon,
        color: "var(--primary)",
        bg: "var(--primary-subtle)",
        fields: [
            { label: "Store Name",   type: "text",   value: "POS Pro Café" },
            { label: "Address",      type: "text",   value: "123 Main Street, NY 10001" },
            { label: "Phone",        type: "tel",    value: "+1 555-0100" },
            { label: "Email",        type: "email",  value: "hello@pospro.com" },
        ],
    },
    {
        title: "Tax & Pricing",
        icon: ReceiptPercentIcon,
        color: "var(--accent-emerald)",
        bg: "rgba(16,185,129,0.08)",
        fields: [
            { label: "Tax Rate (%)",  type: "number", value: "10" },
            { label: "Currency",      type: "text",   value: "USD ($)" },
        ],
    },
    {
        title: "Receipt Settings",
        icon: PrinterIcon,
        color: "var(--accent-amber)",
        bg: "rgba(245,158,11,0.08)",
        fields: [
            { label: "Receipt Footer", type: "text", value: "Thank you for your visit!" },
            { label: "Printer Name",   type: "text", value: "Epson TM-T88" },
        ],
    },
];

const TOGGLE_SETTINGS = [
    { label: "Email Notifications",    desc: "Get notified for new orders",              icon: BellIcon,         enabled: true },
    { label: "Low Stock Alerts",       desc: "Alert when items drop below threshold",    icon: BellIcon,         enabled: true },
    { label: "Two-Factor Auth",        desc: "Require 2FA for all staff logins",         icon: ShieldCheckIcon,  enabled: false },
    { label: "Auto-print Receipts",    desc: "Print receipt after every completed sale", icon: PrinterIcon,      enabled: false },
];

export default function SettingsPage() {
    return (
        <div className="space-y-8 animate-fade-in max-w-3xl">
            {/* Header */}
            <div>
                <h1 className="font-display font-bold text-2xl tracking-tight text-foreground">Settings</h1>
                <p className="text-sm text-foreground-muted mt-0.5">System configuration and preferences.</p>
            </div>

            {/* Form sections */}
            {SECTIONS.map(section => {
                const Icon = section.icon;
                return (
                    <div key={section.title} className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
                        <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
                            <div className="h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ background: section.bg }}>
                                <Icon className="h-5 w-5" style={{ color: section.color }} />
                            </div>
                            <h2 className="font-display font-semibold text-foreground">{section.title}</h2>
                        </div>
                        <div className="p-6 grid gap-4 sm:grid-cols-2">
                            {section.fields.map(f => (
                                <div key={f.label}>
                                    <label className="block text-sm font-medium text-foreground mb-1.5">{f.label}</label>
                                    <input
                                        type={f.type}
                                        defaultValue={f.value}
                                        className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="px-6 pb-6 flex justify-end">
                            <button className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-primary transition-all hover:-translate-y-0.5 active:scale-[0.97]"
                                style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}>
                                Save Changes
                            </button>
                        </div>
                    </div>
                );
            })}

            {/* Toggle settings */}
            <div className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
                    <div className="h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(239,68,68,0.08)" }}>
                        <BellIcon className="h-5 w-5 text-destructive" />
                    </div>
                    <h2 className="font-display font-semibold text-foreground">Preferences & Notifications</h2>
                </div>
                <div className="divide-y divide-border">
                    {TOGGLE_SETTINGS.map(s => {
                        const Icon = s.icon;
                        return (
                            <div key={s.label} className="flex items-center justify-between px-6 py-4 hover:bg-surface-hover transition-colors">
                                <div className="flex items-center gap-3">
                                    <Icon className="h-5 w-5 text-foreground-muted" />
                                    <div>
                                        <p className="text-sm font-semibold text-foreground">{s.label}</p>
                                        <p className="text-xs text-foreground-muted">{s.desc}</p>
                                    </div>
                                </div>
                                <button
                                    className="relative h-6 w-11 rounded-full transition-colors duration-200 focus:outline-none"
                                    style={{ background: s.enabled ? "var(--primary)" : "var(--border-strong)" }}
                                >
                                    <span
                                        className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                                        style={{ transform: s.enabled ? "translateX(20px)" : "translateX(0)" }}
                                    />
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Danger zone */}
            <div className="rounded-2xl border border-destructive/30 bg-destructive-subtle shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-destructive/20">
                    <h2 className="font-display font-semibold text-destructive">Danger Zone</h2>
                    <p className="text-xs text-destructive/70 mt-0.5">Irreversible actions — proceed with caution.</p>
                </div>
                <div className="p-6 space-y-3">
                    {["Clear All Orders", "Reset Inventory", "Delete All Customers"].map(action => (
                        <button key={action}
                            className="w-full flex items-center justify-between rounded-xl border border-destructive/30 px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/5 transition-colors group">
                            {action}
                            <ChevronRightIcon className="h-4 w-4 opacity-50 group-hover:opacity-100" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
