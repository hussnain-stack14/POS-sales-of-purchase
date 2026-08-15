import { useState } from "react";
import {
    MagnifyingGlassIcon,
    MinusIcon,
    PlusIcon,
    TrashIcon,
    ShoppingBagIcon,
    TicketIcon,
    ArrowPathIcon,
    PauseIcon,
    UserCircleIcon,
    CreditCardIcon,
    BanknotesIcon,
    BoltIcon,
    XCircleIcon,
    CheckCircleIcon,
} from "@heroicons/react/24/outline";

// ─── Data ─────────────────────────────────────────────────────────────────────

const CATEGORIES = [
    { id: "All",       label: "All Items",   emoji: "✨" },
    { id: "Coffee",    label: "Coffee",       emoji: "☕" },
    { id: "Bakery",    label: "Bakery",       emoji: "🥐" },
    { id: "Beverages", label: "Beverages",    emoji: "🥤" },
    { id: "Snacks",    label: "Snacks",       emoji: "🍪" },
];

const PRODUCTS = [
    { id: 1,  name: "Caramel Macchiato",  price: 5.50, category: "Coffee",    emoji: "☕", gradient: "from-amber-400 to-orange-400" },
    { id: 2,  name: "Cappuccino",          price: 4.50, category: "Coffee",    emoji: "☕", gradient: "from-orange-300 to-amber-500" },
    { id: 3,  name: "Iced Latte",          price: 4.75, category: "Coffee",    emoji: "🧊", gradient: "from-sky-300 to-blue-400" },
    { id: 4,  name: "Croissant",           price: 3.25, category: "Bakery",    emoji: "🥐", gradient: "from-yellow-300 to-amber-400" },
    { id: 5,  name: "Blueberry Muffin",    price: 3.50, category: "Bakery",    emoji: "🫐", gradient: "from-violet-400 to-indigo-500" },
    { id: 6,  name: "Green Tea",           price: 3.00, category: "Beverages", emoji: "🍵", gradient: "from-emerald-300 to-green-500" },
    { id: 7,  name: "Lemonade",            price: 3.75, category: "Beverages", emoji: "🍋", gradient: "from-yellow-300 to-lime-400" },
    { id: 8,  name: "Chocolate Cookie",    price: 2.50, category: "Snacks",    emoji: "🍪", gradient: "from-stone-400 to-amber-700" },
    { id: 9,  name: "Cheesecake Slice",    price: 6.00, category: "Bakery",    emoji: "🍰", gradient: "from-rose-300 to-pink-400" },
    { id: 10, name: "Espresso Shot",       price: 2.75, category: "Coffee",    emoji: "☕", gradient: "from-stone-500 to-amber-800" },
    { id: 11, name: "Smoothie Bowl",       price: 7.50, category: "Beverages", emoji: "🍓", gradient: "from-fuchsia-400 to-rose-400" },
    { id: 12, name: "Bagel & Cream",       price: 4.25, category: "Bakery",    emoji: "🥯", gradient: "from-amber-200 to-orange-300" },
];

type CartItem = typeof PRODUCTS[0] & { qty: number };

// ─── Sub-components ─────────────────────────────────────────────────────────

function CategoryTabs({
    active,
    onSelect,
}: {
    active: string;
    onSelect: (id: string) => void;
}) {
    return (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none" style={{ scrollbarWidth: "none" }}>
            {CATEGORIES.map((cat) => {
                const isActive = active === cat.id;
                return (
                    <button
                        key={cat.id}
                        onClick={() => onSelect(cat.id)}
                        className={`
                            flex-shrink-0 flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold
                            transition-all duration-200 active:scale-95
                            ${isActive
                                ? "text-white shadow-primary"
                                : "bg-surface border border-border text-foreground-muted hover:text-foreground hover:border-primary/40 hover:bg-primary-subtle"
                            }
                        `}
                        style={isActive ? {
                            background: "linear-gradient(135deg, var(--primary), #818cf8)",
                            border: "none",
                        } : undefined}
                    >
                        <span>{cat.emoji}</span>
                        <span>{cat.label}</span>
                    </button>
                );
            })}
        </div>
    );
}

function ProductCard({
    product,
    cartQty,
    onAdd,
}: {
    product: typeof PRODUCTS[0];
    cartQty: number;
    onAdd: () => void;
}) {
    const [bouncing, setBouncing] = useState(false);

    const handleClick = () => {
        onAdd();
        setBouncing(true);
        setTimeout(() => setBouncing(false), 400);
    };

    return (
        <button
            onClick={handleClick}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-sm transition-all duration-200 hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5 active:scale-[0.97]"
        >
            {/* Cart badge */}
            {cartQty > 0 && (
                <span
                    className="absolute top-2 right-2 z-10 h-6 min-w-[24px] px-1 flex items-center justify-center rounded-full text-xs font-bold text-white shadow-md animate-scale-in"
                    style={{ background: "var(--primary)" }}
                >
                    {cartQty}
                </span>
            )}

            {/* Image / gradient area */}
            <div className={`relative h-28 w-full bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
                <span
                    className={`text-5xl transition-transform duration-300 group-hover:scale-110 ${bouncing ? "animate-cart-bounce" : ""}`}
                >
                    {product.emoji}
                </span>
                {/* Subtle shine */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col p-3">
                <h3 className="text-sm font-semibold text-foreground leading-tight line-clamp-2">{product.name}</h3>
                <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-base font-bold" style={{ color: "var(--primary)" }}>
                        ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xs text-foreground-subtle bg-surface-hover rounded-full px-2 py-0.5">
                        {product.category}
                    </span>
                </div>
            </div>

            {/* Add overlay on hover */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center py-2 bg-primary/90 text-white text-xs font-semibold translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                + Add to Order
            </div>
        </button>
    );
}

function CartPanel({
    cart,
    onUpdateQty,
    onRemove,
    onClear,
    onCheckout,
}: {
    cart: CartItem[];
    onUpdateQty: (id: number, delta: number) => void;
    onRemove: (id: number) => void;
    onClear: () => void;
    onCheckout: (method: "cash" | "card" | "split") => void;
}) {
    const [discount, setDiscount] = useState(0);
    const [promoInput, setPromoInput] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);
    const [checkoutSuccess, setCheckoutSuccess] = useState(false);

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discountAmount = subtotal * (discount / 100);
    const tax = (subtotal - discountAmount) * 0.1;
    const total = subtotal - discountAmount + tax;

    const applyPromo = () => {
        if (promoInput.toUpperCase() === "SAVE10") {
            setDiscount(10);
            setPromoApplied(true);
        }
    };

    const handleCheckout = async (method: "cash" | "card" | "split") => {
        if (cart.length === 0) return;
        try {
            const res = await fetch("http://localhost:5000/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items: cart.map(i => ({ productId: i.id, name: i.name, price: i.price, qty: i.qty })),
                    subtotal,
                    discount: discountAmount,
                    tax,
                    total,
                    paymentMethod: method,
                }),
            });
            if (res.ok) {
                setCheckoutSuccess(true);
                setTimeout(() => {
                    setCheckoutSuccess(false);
                    onCheckout(method);
                    setDiscount(0);
                    setPromoInput("");
                    setPromoApplied(false);
                }, 1500);
            }
        } catch {
            onCheckout(method); // offline mode
            setTimeout(() => {
                setCheckoutSuccess(false);
                setDiscount(0);
                setPromoInput("");
                setPromoApplied(false);
            }, 1500);
            setCheckoutSuccess(true);
        }
    };

    return (
        <div className="flex flex-col h-full" style={{ background: "var(--surface)" }}>
            {/* Cart Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <div>
                    <h2 className="font-display font-bold text-foreground text-base">Current Order</h2>
                    <p className="text-xs text-foreground-muted mt-0.5">#{String(Math.floor(Math.random() * 9000) + 1000)}</p>
                </div>
                <div className="flex items-center gap-2">
                    <button title="Assign Customer" className="h-8 w-8 flex items-center justify-center rounded-lg text-foreground-muted hover:text-primary hover:bg-primary-subtle transition-colors">
                        <UserCircleIcon className="h-5 w-5" />
                    </button>
                    {cart.length > 0 && (
                        <button onClick={onClear} title="Clear Order" className="h-8 w-8 flex items-center justify-center rounded-lg text-foreground-muted hover:text-destructive hover:bg-destructive-subtle transition-colors">
                            <XCircleIcon className="h-5 w-5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Success overlay */}
            {checkoutSuccess && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/95 animate-scale-in rounded-2xl">
                    <div className="h-20 w-20 rounded-full flex items-center justify-center mb-4"
                        style={{ background: "rgba(16,185,129,0.12)" }}>
                        <CheckCircleIcon className="h-12 w-12" style={{ color: "var(--success)" }} />
                    </div>
                    <p className="font-display font-bold text-foreground text-xl">Payment Complete!</p>
                    <p className="text-foreground-muted text-sm mt-1">Order placed successfully</p>
                </div>
            )}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
                {cart.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center py-12">
                        <div className="h-20 w-20 rounded-2xl flex items-center justify-center mb-4"
                            style={{ background: "var(--primary-subtle)" }}>
                            <ShoppingBagIcon className="h-10 w-10" style={{ color: "var(--primary)" }} />
                        </div>
                        <p className="font-semibold text-foreground">Cart is empty</p>
                        <p className="text-sm text-foreground-muted mt-1">Add items from the menu</p>
                    </div>
                ) : (
                    cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-3 p-3 rounded-xl border border-border bg-surface hover:bg-surface-hover transition-colors animate-slide-right group"
                        >
                            {/* Color swatch */}
                            <div className={`h-10 w-10 flex-shrink-0 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-lg`}>
                                {item.emoji}
                            </div>

                            {/* Name + price */}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
                                <p className="text-xs text-foreground-muted">${item.price.toFixed(2)} each</p>
                            </div>

                            {/* Qty stepper */}
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => onUpdateQty(item.id, -1)}
                                    className="h-7 w-7 flex items-center justify-center rounded-lg border border-border text-foreground-muted hover:border-primary hover:text-primary hover:bg-primary-subtle transition-all active:scale-90"
                                >
                                    <MinusIcon className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-8 text-center text-sm font-bold text-foreground">{item.qty}</span>
                                <button
                                    onClick={() => onUpdateQty(item.id, 1)}
                                    className="h-7 w-7 flex items-center justify-center rounded-lg border border-border text-foreground-muted hover:border-primary hover:text-primary hover:bg-primary-subtle transition-all active:scale-90"
                                >
                                    <PlusIcon className="h-3.5 w-3.5" />
                                </button>
                            </div>

                            {/* Line total + remove */}
                            <div className="text-right min-w-[48px]">
                                <p className="text-sm font-bold text-foreground">${(item.price * item.qty).toFixed(2)}</p>
                                <button
                                    onClick={() => onRemove(item.id)}
                                    className="text-foreground-subtle hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 mt-0.5"
                                >
                                    <TrashIcon className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Promo Code */}
            {cart.length > 0 && (
                <div className="px-4 pb-2">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <TicketIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground-muted" />
                            <input
                                type="text"
                                placeholder='Promo code (try "SAVE10")'
                                value={promoInput}
                                onChange={e => setPromoInput(e.target.value)}
                                disabled={promoApplied}
                                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-border bg-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-60"
                            />
                        </div>
                        <button
                            onClick={applyPromo}
                            disabled={promoApplied || !promoInput}
                            className="px-3 py-2 rounded-xl text-xs font-semibold text-white transition-all active:scale-95 disabled:opacity-50"
                            style={{ background: promoApplied ? "var(--success)" : "var(--primary)" }}
                        >
                            {promoApplied ? "✓ Applied" : "Apply"}
                        </button>
                    </div>
                </div>
            )}

            {/* Totals */}
            <div className="px-4 py-3 border-t border-border" style={{ background: "#f8fafc" }}>
                <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-foreground-muted">
                        <span>Subtotal</span>
                        <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                        <div className="flex justify-between" style={{ color: "var(--success)" }}>
                            <span>Discount ({discount}%)</span>
                            <span className="font-medium">-${discountAmount.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="flex justify-between text-foreground-muted">
                        <span>Tax (10%)</span>
                        <span className="font-medium text-foreground">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-border">
                        <span className="font-display font-bold text-foreground text-base">Total</span>
                        <span
                            className="font-display font-bold text-2xl"
                            style={{ color: "var(--primary)" }}
                        >
                            ${total.toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            {/* Payment Buttons */}
            <div className="p-4 space-y-2 border-t border-border">
                {/* Cash — primary CTA */}
                <button
                    onClick={() => handleCheckout("cash")}
                    disabled={cart.length === 0}
                    className="w-full flex items-center justify-center gap-3 rounded-xl py-3.5 font-semibold text-white text-sm transition-all duration-200 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed shadow-emerald"
                    style={{ background: "linear-gradient(135deg, var(--accent-emerald), #059669)" }}
                >
                    <BanknotesIcon className="h-5 w-5" />
                    Pay with Cash
                </button>

                {/* Card + Split */}
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={() => handleCheckout("card")}
                        disabled={cart.length === 0}
                        className="flex items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white text-sm transition-all duration-200 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed shadow-primary"
                        style={{ background: "linear-gradient(135deg, var(--primary), #818cf8)" }}
                    >
                        <CreditCardIcon className="h-5 w-5" />
                        Card
                    </button>
                    <button
                        onClick={() => handleCheckout("split")}
                        disabled={cart.length === 0}
                        className="flex items-center justify-center gap-2 rounded-xl py-3 font-semibold text-sm transition-all duration-200 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed border-2"
                        style={{
                            borderColor: "var(--accent-amber)",
                            color: "var(--accent-amber)",
                            background: "rgba(245,158,11,0.06)",
                        }}
                    >
                        <BoltIcon className="h-5 w-5" />
                        Split
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Main POS Page ───────────────────────────────────────────────────────────

export default function POSTerminal() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [cart, setCart] = useState<CartItem[]>([]);
    const [orderNum] = useState(() => Math.floor(Math.random() * 9000) + 1000);

    const filteredProducts = PRODUCTS.filter((p) => {
        const matchCat = activeCategory === "All" || p.category === activeCategory;
        const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    const addToCart = (product: typeof PRODUCTS[0]) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === product.id);
            if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const updateQty = (id: number, delta: number) => {
        setCart(prev =>
            prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)
                .filter(i => i.qty > 0)
        );
    };

    const removeItem = (id: number) => setCart(prev => prev.filter(i => i.id !== id));
    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((s, i) => s + i.qty, 0);

    return (
        <div className="flex h-full overflow-hidden" style={{ background: "var(--background)" }}>

            {/* ── Left: Products ── */}
            <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

                {/* POS Top Bar */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-surface">
                    <div>
                        <h1 className="font-display font-bold text-foreground text-lg leading-tight">New Sale</h1>
                        <p className="text-xs text-foreground-muted">Order #{orderNum}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-medium text-foreground-muted hover:text-foreground hover:bg-surface-hover transition-all">
                            <PauseIcon className="h-4 w-4" />
                            <span className="hidden sm:inline">Hold</span>
                        </button>
                        <button
                            onClick={clearCart}
                            className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-medium text-foreground-muted hover:text-destructive hover:border-destructive/30 hover:bg-destructive-subtle transition-all"
                        >
                            <ArrowPathIcon className="h-4 w-4" />
                            <span className="hidden sm:inline">Void</span>
                        </button>
                        {/* Cart count pill — mobile only */}
                        {cartCount > 0 && (
                            <div className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-white shadow-primary animate-scale-in"
                                style={{ background: "var(--primary)" }}>
                                <ShoppingBagIcon className="h-4 w-4" />
                                {cartCount}
                            </div>
                        )}
                    </div>
                </div>

                {/* Search + Categories */}
                <div className="px-6 py-4 space-y-3 border-b border-border bg-surface">
                    {/* Search */}
                    <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
                        <input
                            type="text"
                            placeholder="Search items..."
                            className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Category tabs */}
                    <CategoryTabs active={activeCategory} onSelect={setActiveCategory} />
                </div>

                {/* Product Grid */}
                <div className="flex-1 overflow-y-auto p-6">
                    {filteredProducts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center py-16">
                            <span className="text-6xl mb-4">🔍</span>
                            <p className="font-semibold text-foreground">No items found</p>
                            <p className="text-sm text-foreground-muted mt-1">Try a different search or category</p>
                        </div>
                    ) : (
                        <div className="grid gap-4" style={{
                            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
                        }}>
                            {filteredProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    cartQty={cart.find(i => i.id === product.id)?.qty ?? 0}
                                    onAdd={() => addToCart(product)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* ── Right: Cart Panel ── */}
            <div
                className="relative flex-shrink-0 flex flex-col border-l border-border overflow-hidden"
                style={{ width: "380px" }}
            >
                <CartPanel
                    cart={cart}
                    onUpdateQty={updateQty}
                    onRemove={removeItem}
                    onClear={clearCart}
                    onCheckout={(method) => {
                        console.log(`Checked out via ${method}`);
                        clearCart();
                    }}
                />
            </div>
        </div>
    );
}
