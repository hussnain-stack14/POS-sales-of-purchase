import { useState, useEffect } from "react";
import {
    UserPlusIcon,
    MagnifyingGlassIcon,
    EnvelopeIcon,
    PhoneIcon,
    XMarkIcon,
    StarIcon,
    UsersIcon,
    CurrencyDollarIcon,
    PencilSquareIcon,
    TrashIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";

interface Customer {
    _id: string;
    name: string;
    email: string;
    phone: string;
    points: number;
    totalSpent: number;
    lastVisit: string;
}

// Deterministic color from name initial
const AVATAR_COLORS = [
    "linear-gradient(135deg, #6366f1, #818cf8)",
    "linear-gradient(135deg, #10b981, #34d399)",
    "linear-gradient(135deg, #f59e0b, #fbbf24)",
    "linear-gradient(135deg, #ef4444, #f87171)",
    "linear-gradient(135deg, #0ea5e9, #38bdf8)",
    "linear-gradient(135deg, #f43f5e, #fb7185)",
    "linear-gradient(135deg, #8b5cf6, #a78bfa)",
];
function avatarColor(name: string) {
    const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
    return AVATAR_COLORS[idx];
}

function getLoyaltyTier(points: number): { label: string; color: string } {
    if (points >= 500) return { label: "Gold",   color: "#f59e0b" };
    if (points >= 200) return { label: "Silver", color: "#94a3b8" };
    return { label: "Bronze", color: "#a16207" };
}

// Mock data for when API is unavailable
const MOCK_CUSTOMERS: Customer[] = [
    { _id: "1", name: "Sarah Johnson", email: "sarah@example.com", phone: "+1 555-0101", points: 520, totalSpent: 248.50, lastVisit: "2026-08-14" },
    { _id: "2", name: "Mike Chen",     email: "mike@example.com",  phone: "+1 555-0102", points: 215, totalSpent: 134.75, lastVisit: "2026-08-13" },
    { _id: "3", name: "Emma Davis",    email: "emma@example.com",  phone: "+1 555-0103", points: 88,  totalSpent: 67.00,  lastVisit: "2026-08-10" },
    { _id: "4", name: "Alex Rivera",   email: "alex@example.com",  phone: "+1 555-0104", points: 612, totalSpent: 390.25, lastVisit: "2026-08-15" },
    { _id: "5", name: "Lily Wang",     email: "lily@example.com",  phone: "+1 555-0105", points: 175, totalSpent: 109.50, lastVisit: "2026-08-12" },
];

export default function CustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
    const [editingId, setEditingId] = useState<string | null>(null);

    useEffect(() => { fetchCustomers(); }, []);

    const fetchCustomers = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/customers");
            if (!res.ok) throw new Error("API error");
            const data = await res.json();
            // Guard: API may return an error object instead of an array
            setCustomers(Array.isArray(data) ? data : MOCK_CUSTOMERS);
        } catch {
            setCustomers(MOCK_CUSTOMERS);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddCustomer = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const isEditing = !!editingId;
            const url = isEditing 
                ? `http://localhost:5000/api/customers/${editingId}`
                : "http://localhost:5000/api/customers";
            const method = isEditing ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                handleCloseModal();
                fetchCustomers();
            }
        } catch {
            // Optimistic UI update
            if (editingId) {
                setCustomers(prev => prev.map(c => c._id === editingId ? { ...c, ...formData } : c));
            } else {
                const newCustomer: Customer = {
                    _id: Date.now().toString(),
                    ...formData,
                    points: 0,
                    totalSpent: 0,
                    lastVisit: new Date().toISOString(),
                };
                setCustomers(prev => [newCustomer, ...prev]);
            }
            handleCloseModal();
        }
    };

    const handleDeleteCustomer = async (id: string) => {
        if (!confirm("Are you sure you want to delete this customer?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/customers/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                fetchCustomers();
            }
        } catch {
            setCustomers(prev => prev.filter(c => c._id !== id));
        }
    };

    const openEditModal = (customer: Customer) => {
        setFormData({ name: customer.name, email: customer.email, phone: customer.phone });
        setEditingId(customer._id);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setFormData({ name: "", email: "", phone: "" });
        setEditingId(null);
    };

    const filtered = customers.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search)
    );

    const totalSpent = customers.reduce((s, c) => s + c.totalSpent, 0);
    const totalPoints = customers.reduce((s, c) => s + c.points, 0);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="font-display font-bold text-2xl tracking-tight text-foreground">Customers</h1>
                    <p className="text-sm text-foreground-muted mt-0.5">Manage customer relationships and loyalty points.</p>
                </div>
                <button
                    onClick={() => { setFormData({ name: "", email: "", phone: "" }); setEditingId(null); setIsModalOpen(true); }}
                    className="self-start flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-primary transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.97]"
                    style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}
                >
                    <UserPlusIcon className="h-5 w-5" />
                    Add Customer
                </button>
            </div>

            {/* Summary stats */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: "Total Customers", value: customers.length,             icon: UsersIcon,         color: "var(--primary)",        bg: "var(--primary-subtle)" },
                    { label: "Total Revenue",   value: `$${totalSpent.toFixed(0)}`,  icon: CurrencyDollarIcon, color: "var(--accent-emerald)", bg: "rgba(16,185,129,0.08)" },
                    { label: "Loyalty Points",  value: totalPoints.toLocaleString(), icon: StarIcon,          color: "var(--accent-amber)",   bg: "rgba(245,158,11,0.08)" },
                ].map(s => {
                    const Icon = s.icon;
                    return (
                        <div key={s.label} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 shadow-sm">
                            <div className="h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg }}>
                                <Icon className="h-5 w-5" style={{ color: s.color }} />
                            </div>
                            <div>
                                <p className="text-xs text-foreground-muted">{s.label}</p>
                                <p className="font-display font-bold text-xl text-foreground">{s.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <MagnifyingGlassIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
                <input
                    type="text"
                    placeholder="Search by name, email, or phone..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead style={{ background: "#f8fafc" }}>
                            <tr className="border-b border-border">
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Customer</th>
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Contact</th>
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Loyalty</th>
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Total Spent</th>
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Last Visit</th>
                                <th className="px-6 py-4 text-right font-semibold text-foreground-muted text-xs uppercase tracking-wide">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {isLoading ? (
                                <tr><td colSpan={6} className="px-6 py-16 text-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                                        <span className="text-foreground-muted text-sm">Loading customers...</span>
                                    </div>
                                </td></tr>
                            ) : filtered.length === 0 ? (
                                <tr><td colSpan={6} className="px-6 py-16 text-center text-foreground-muted">
                                    <span className="text-4xl block mb-3">👥</span>
                                    No customers found.
                                </td></tr>
                            ) : filtered.map(customer => {
                                const tier = getLoyaltyTier(customer.points);
                                return (
                                    <tr key={customer._id} className="group transition-colors hover:bg-surface-hover">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="h-10 w-10 rounded-xl flex-shrink-0 flex items-center justify-center text-sm font-bold text-white shadow-sm"
                                                    style={{ background: avatarColor(customer.name) }}
                                                >
                                                    {customer.name.charAt(0)}
                                                </div>
                                                <span className="font-semibold text-foreground">{customer.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1 text-foreground-muted">
                                                <div className="flex items-center gap-1.5 text-xs">
                                                    <EnvelopeIcon className="h-3.5 w-3.5 flex-shrink-0" />
                                                    {customer.email}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs">
                                                    <PhoneIcon className="h-3.5 w-3.5 flex-shrink-0" />
                                                    {customer.phone}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <StarSolid className="h-4 w-4 flex-shrink-0" style={{ color: tier.color }} />
                                                <div>
                                                    <span className="font-semibold text-foreground">{customer.points}</span>
                                                    <span className="text-xs text-foreground-muted"> pts</span>
                                                    <div className="text-xs font-medium mt-0.5" style={{ color: tier.color }}>{tier.label}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-bold text-foreground">
                                            ${customer.totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-6 py-4 text-foreground-muted text-sm">
                                            {new Date(customer.lastVisit).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button 
                                                    onClick={() => openEditModal(customer)}
                                                    className="rounded-lg p-1.5 text-foreground-muted hover:bg-primary-subtle hover:text-primary transition-colors"
                                                >
                                                    <PencilSquareIcon className="h-5 w-5" />
                                                </button>
                                                <button 
                                                    onClick={() => handleDeleteCustomer(customer._id)}
                                                    className="rounded-lg p-1.5 text-foreground-muted hover:bg-destructive-subtle hover:text-destructive transition-colors"
                                                >
                                                    <TrashIcon className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Customer Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fade-in">
                    <div className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-lg ring-1 ring-black/5 animate-scale-in">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-display font-bold text-lg text-foreground">{editingId ? "Edit Customer" : "Add New Customer"}</h2>
                            <button onClick={handleCloseModal} className="rounded-xl p-1.5 text-foreground-muted hover:bg-surface-hover transition-colors">
                                <XMarkIcon className="h-5 w-5" />
                            </button>
                        </div>
                        <form onSubmit={handleAddCustomer} className="space-y-4">
                            {[
                                { label: "Full Name", key: "name",  type: "text",  placeholder: "Jane Smith" },
                                { label: "Email",     key: "email", type: "email", placeholder: "jane@example.com" },
                                { label: "Phone",     key: "phone", type: "tel",   placeholder: "+1 555-0100" },
                            ].map(f => (
                                <div key={f.key}>
                                    <label className="block text-sm font-medium text-foreground mb-1">{f.label}</label>
                                    <input
                                        type={f.type}
                                        required
                                        placeholder={f.placeholder}
                                        className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        value={(formData as any)[f.key]}
                                        onChange={e => setFormData({ ...formData, [f.key]: e.target.value })}
                                    />
                                </div>
                            ))}
                            <div className="flex justify-end gap-3 pt-2">
                                <button type="button" onClick={handleCloseModal}
                                    className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-surface-hover transition-colors">
                                    Cancel
                                </button>
                                <button type="submit"
                                    className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-primary transition-all hover:-translate-y-0.5 active:scale-[0.97]"
                                    style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}>
                                    {editingId ? "Update Customer" : "Save Customer"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
