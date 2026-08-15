import { useState } from "react";
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    MagnifyingGlassIcon,
    XMarkIcon,
    CubeIcon,
    ExclamationTriangleIcon,
    TagIcon,
} from "@heroicons/react/24/outline";

const ALL_PRODUCTS = [
    { id: 1,  name: "Caramel Macchiato",  category: "Coffee",    price: 5.50, stock: 156, emoji: "☕" },
    { id: 2,  name: "Cappuccino",          category: "Coffee",    price: 4.50, stock: 89,  emoji: "☕" },
    { id: 3,  name: "Iced Latte",          category: "Coffee",    price: 4.75, stock: 45,  emoji: "🧊" },
    { id: 4,  name: "Croissant",           category: "Bakery",    price: 3.25, stock: 12,  emoji: "🥐" },
    { id: 5,  name: "Blueberry Muffin",    category: "Bakery",    price: 3.50, stock: 5,   emoji: "🫐" },
    { id: 6,  name: "Green Tea",           category: "Beverages", price: 3.00, stock: 240, emoji: "🍵" },
    { id: 7,  name: "Lemonade",            category: "Beverages", price: 3.75, stock: 0,   emoji: "🍋" },
    { id: 8,  name: "Chocolate Cookie",    category: "Snacks",    price: 2.50, stock: 67,  emoji: "🍪" },
    { id: 9,  name: "Cheesecake Slice",    category: "Bakery",    price: 6.00, stock: 8,   emoji: "🍰" },
];

const CATEGORY_COLORS: Record<string, string> = {
    Coffee:    "bg-amber-50 text-amber-700 border-amber-200",
    Bakery:    "bg-rose-50 text-rose-700 border-rose-200",
    Beverages: "bg-sky-50 text-sky-700 border-sky-200",
    Snacks:    "bg-stone-50 text-stone-700 border-stone-200",
};

function getStatus(stock: number): { label: string; classes: string; dot: string } {
    if (stock === 0) return { label: "Out of Stock", classes: "bg-red-50 text-red-700 border-red-200", dot: "bg-red-500" };
    if (stock <= 15) return { label: "Low Stock",    classes: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500" };
    return { label: "In Stock",      classes: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" };
}

export default function ProductsPage() {
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filtered = ALL_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );

    const lowStockCount = ALL_PRODUCTS.filter(p => p.stock > 0 && p.stock <= 15).length;
    const outOfStockCount = ALL_PRODUCTS.filter(p => p.stock === 0).length;
    const categories = [...new Set(ALL_PRODUCTS.map(p => p.category))].length;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="font-display font-bold text-2xl tracking-tight text-foreground">Products</h1>
                    <p className="text-sm text-foreground-muted mt-0.5">Manage your inventory, pricing, and stock levels.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="self-start flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-primary transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.97]"
                    style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}
                >
                    <PlusIcon className="h-5 w-5" />
                    Add Product
                </button>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: "Total Products", value: ALL_PRODUCTS.length, icon: CubeIcon, color: "var(--primary)", bg: "var(--primary-subtle)" },
                    { label: "Categories",     value: categories,         icon: TagIcon,  color: "var(--accent-emerald)", bg: "rgba(16,185,129,0.08)" },
                    { label: "Low / Out of Stock", value: `${lowStockCount} / ${outOfStockCount}`, icon: ExclamationTriangleIcon, color: "var(--warning)", bg: "rgba(245,158,11,0.08)" },
                ].map(s => {
                    const Icon = s.icon;
                    return (
                        <div key={s.label} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 shadow-sm">
                            <div className="h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ background: s.bg }}>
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
            <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
                <input
                    type="text"
                    placeholder="Search products by name or category..."
                    className="w-full max-w-md rounded-xl border border-border bg-surface py-2.5 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead style={{ background: "#f8fafc" }}>
                            <tr className="border-b border-border">
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Product</th>
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Category</th>
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Price</th>
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Stock</th>
                                <th className="px-6 py-4 font-semibold text-foreground-muted text-xs uppercase tracking-wide">Status</th>
                                <th className="px-6 py-4 text-right font-semibold text-foreground-muted text-xs uppercase tracking-wide">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-16 text-center text-foreground-muted">
                                        <span className="text-4xl block mb-3">🔍</span>
                                        No products match your search.
                                    </td>
                                </tr>
                            ) : filtered.map((product) => {
                                const status = getStatus(product.stock);
                                const catColor = CATEGORY_COLORS[product.category] ?? "bg-slate-50 text-slate-700 border-slate-200";
                                const maxStock = 300;
                                const pct = Math.min(100, (product.stock / maxStock) * 100);

                                return (
                                    <tr key={product.id} className="group transition-colors hover:bg-surface-hover">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <span className="text-2xl">{product.emoji}</span>
                                                <span className="font-semibold text-foreground">{product.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${catColor}`}>
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-bold text-foreground">${product.price.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <span className="font-medium text-foreground w-8 text-right">{product.stock}</span>
                                                <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden min-w-[64px]">
                                                    <div
                                                        className="h-full rounded-full transition-all"
                                                        style={{
                                                            width: `${pct}%`,
                                                            background: product.stock === 0 ? "#ef4444"
                                                                : product.stock <= 15 ? "#f59e0b"
                                                                : "var(--success)",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${status.classes}`}>
                                                <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                                                {status.label}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="rounded-lg p-1.5 text-foreground-muted hover:bg-primary-subtle hover:text-primary transition-colors">
                                                    <PencilSquareIcon className="h-4 w-4" />
                                                </button>
                                                <button className="rounded-lg p-1.5 text-foreground-muted hover:bg-destructive-subtle hover:text-destructive transition-colors">
                                                    <TrashIcon className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center justify-between border-t border-border px-6 py-4">
                    <span className="text-sm text-foreground-muted">Showing {filtered.length} of {ALL_PRODUCTS.length} products</span>
                    <div className="flex gap-2">
                        <button className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium hover:bg-surface-hover disabled:opacity-40 transition-colors" disabled>Previous</button>
                        <button className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium hover:bg-surface-hover disabled:opacity-40 transition-colors" disabled>Next</button>
                    </div>
                </div>
            </div>

            {/* Add Product Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fade-in">
                    <div className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-lg ring-1 ring-black/5 animate-scale-in">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-display font-bold text-lg text-foreground">Add New Product</h2>
                            <button onClick={() => setIsModalOpen(false)} className="rounded-xl p-1.5 text-foreground-muted hover:bg-surface-hover transition-colors">
                                <XMarkIcon className="h-5 w-5" />
                            </button>
                        </div>
                        <form className="space-y-4" onSubmit={e => { e.preventDefault(); setIsModalOpen(false); }}>
                            {[
                                { label: "Product Name", type: "text", placeholder: "e.g. Vanilla Latte" },
                                { label: "Price ($)",    type: "number", placeholder: "e.g. 4.99" },
                                { label: "Stock Qty",   type: "number", placeholder: "e.g. 100" },
                            ].map(f => (
                                <div key={f.label}>
                                    <label className="block text-sm font-medium text-foreground mb-1">{f.label}</label>
                                    <input
                                        type={f.type}
                                        placeholder={f.placeholder}
                                        required
                                        className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                </div>
                            ))}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1">Category</label>
                                <select className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
                                    {["Coffee", "Bakery", "Beverages", "Snacks"].map(c => (
                                        <option key={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex justify-end gap-3 pt-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-surface-hover transition-colors">Cancel</button>
                                <button type="submit" className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-primary transition-all hover:-translate-y-0.5 active:scale-[0.97]"
                                    style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}>
                                    Save Product
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
