import { useEffect, useMemo, useState } from "react";
import { products, type Product } from "./data/products";
import { cn } from "./utils/cn";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

type CartLine = {
  productId: string;
  qty: number;
};

function formatMoney(n: number) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

function StarRow({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const isFull = i < full;
        const isHalf = i === full && half;
        return (
          <span key={i} className={cn("text-[13px]", isFull || isHalf ? "text-amber-500" : "text-zinc-300")}>
            ★
          </span>
        );
      })}
    </div>
  );
}

function Icon({ name, className }: { name: "heart" | "bag" | "search" | "x"; className?: string }) {
  const common = "fill-none stroke-current";
  if (name === "heart")
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <path
          className={common}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"
        />
      </svg>
    );
  if (name === "bag")
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <path className={common} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M6 8V7a6 6 0 0 1 12 0v1" />
        <path
          className={common}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 8h12l1.5 13H4.5L6 8Z"
        />
      </svg>
    );
  if (name === "search")
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <path className={common} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
        <path className={common} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M16.5 16.5 21 21" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path className={common} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function ProductCard({
  product,
  wished,
  onToggleWish,
  onQuickAdd,
}: {
  product: Product;
  wished: boolean;
  onToggleWish: () => void;
  onQuickAdd: () => void;
}) {
  const discount = product.compareAt ? clamp01(1 - product.price / product.compareAt) : 0;

  return (
    <div className="group rounded-2xl border border-white/60 bg-white/70 shadow-sm shadow-zinc-200/60 ring-1 ring-zinc-900/5 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-zinc-200/80">
      <div className="relative overflow-hidden rounded-2xl">
        <div
          className={cn(
            "h-44 w-full bg-gradient-to-br",
            product.gradient.from,
            product.gradient.via ?? "",
            product.gradient.to
          )}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-black/0 to-white/10" />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          {product.badge ? (
            <span className="rounded-full bg-white/85 px-2.5 py-1 text-xs font-semibold text-zinc-800 shadow-sm ring-1 ring-black/5">
              {product.badge}
            </span>
          ) : null}
          {discount > 0 ? (
            <span className="rounded-full bg-zinc-900/80 px-2.5 py-1 text-xs font-semibold text-white shadow-sm ring-1 ring-white/10">
              {Math.round(discount * 100)}% off
            </span>
          ) : null}
        </div>

        <button
          onClick={onToggleWish}
          className={cn(
            "absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 shadow-sm ring-1 ring-black/5 backdrop-blur transition hover:bg-white",
            wished ? "text-rose-600" : "text-zinc-700"
          )}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Icon name="heart" className={cn("h-5 w-5", wished ? "fill-rose-500 stroke-rose-600" : "")} />
        </button>

        <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={onQuickAdd}
            className="w-full rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-zinc-900/20 ring-1 ring-white/10 transition hover:bg-zinc-900"
          >
            Quick add
          </button>
        </div>
      </div>

      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-zinc-500">{product.brand}</p>
            <h3 className="truncate text-sm font-semibold text-zinc-900">{product.name}</h3>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-zinc-900">{formatMoney(product.price)}</div>
            {product.compareAt ? (
              <div className="text-xs text-zinc-500 line-through">{formatMoney(product.compareAt)}</div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <StarRow rating={product.rating} />
            <span className="text-xs text-zinc-500">({product.reviews})</span>
          </div>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 3).map((c) => (
              <span key={c} className="h-2.5 w-2.5 rounded-full bg-zinc-200 ring-1 ring-zinc-300" title={c} />
            ))}
          </div>
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-zinc-600">{product.description}</p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {product.tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 ring-1 ring-zinc-200">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Drawer({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div className={cn("fixed inset-0 z-50", open ? "pointer-events-auto" : "pointer-events-none")}>
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-black/35 transition-opacity",
          open ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        className={cn(
          "absolute right-0 top-0 h-full w-full max-w-md transform bg-white shadow-xl transition",
          open ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
      >
        {children}
      </div>
    </div>
  );
}

export function App() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [activeTag, setActiveTag] = useState<string | "all">("all");
  const [wishes, setWishes] = useState<Record<string, boolean>>({});
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const tags = useMemo(() => {
    const s = new Set<string>();
    for (const p of products) for (const t of p.tags) s.add(t);
    return ["all" as const, ...Array.from(s).sort()];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesQuery = !q || `${p.name} ${p.brand} ${p.tags.join(" ")}`.toLowerCase().includes(q);
      const matchesTag = activeTag === "all" || p.tags.includes(activeTag);
      return matchesQuery && matchesTag;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [query, activeTag, sort]);

  const cartCount = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart]);

  const cartLines: CartLine[] = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, qty]) => qty > 0)
        .map(([productId, qty]) => ({ productId, qty })),
    [cart]
  );

  const subtotal = useMemo(() => {
    const map = new Map(products.map((p) => [p.id, p] as const));
    return cartLines.reduce((sum, l) => sum + (map.get(l.productId)?.price ?? 0) * l.qty, 0);
  }, [cartLines]);

  function toggleWish(id: string) {
    setWishes((w) => ({ ...w, [id]: !w[id] }));
  }

  function addToCart(id: string) {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    setCartOpen(true);
  }

  function setQty(id: string, qty: number) {
    setCart((c) => ({ ...c, [id]: Math.max(0, Math.min(99, qty)) }));
  }

  function clearCart() {
    setCart({});
  }

  const wishCount = useMemo(() => Object.values(wishes).filter(Boolean).length, [wishes]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-zinc-100">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-sky-400 shadow-sm ring-1 ring-black/5" />
                <div>
                  <div className="text-sm font-semibold tracking-tight text-zinc-900">Gradient Goods</div>
                  <div className="text-xs text-zinc-500">E-commerce storefront demo</div>
                </div>
              </div>

              <button
                onClick={() => setCartOpen(true)}
                className="relative inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5 transition hover:bg-zinc-50 sm:hidden"
                aria-label="Open cart"
              >
                <Icon name="bag" className="h-5 w-5" />
                <span>Cart</span>
                {cartCount > 0 ? (
                  <span className="absolute -right-2 -top-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-zinc-900 px-2 text-xs font-semibold text-white">
                    {cartCount}
                  </span>
                ) : null}
              </button>
            </div>

            <div className="flex flex-1 items-center gap-2 sm:max-w-xl">
              <div className="relative flex-1">
                <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, tags, brand…"
                  className="w-full rounded-xl border border-zinc-200 bg-white/90 py-2.5 pl-10 pr-3 text-sm text-zinc-900 shadow-sm ring-1 ring-black/5 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"
                />
              </div>

              <div className="hidden items-center gap-2 sm:flex">
                <button
                  onClick={() => setCartOpen(true)}
                  className="relative inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5 transition hover:bg-zinc-50"
                >
                  <Icon name="bag" className="h-5 w-5" />
                  <span>Cart</span>
                  {cartCount > 0 ? (
                    <span className="ml-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-zinc-900 px-2 text-xs font-semibold text-white">
                      {cartCount}
                    </span>
                  ) : null}
                </button>

                <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5">
                  <Icon name="heart" className={cn("h-5 w-5", wishCount ? "text-rose-600" : "text-zinc-700")} />
                  <span>{wishCount}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTag(t)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition",
                    activeTag === t
                      ? "bg-zinc-900 text-white ring-zinc-900"
                      : "bg-white/80 text-zinc-700 ring-zinc-200 hover:bg-white"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-zinc-500">Sort</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-xl border border-zinc-200 bg-white/90 px-3 py-2 text-sm text-zinc-900 shadow-sm ring-1 ring-black/5 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="rounded-3xl border border-white/60 bg-white/60 p-5 shadow-sm shadow-zinc-200/60 ring-1 ring-zinc-900/5 backdrop-blur sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Shop gradients you can’t scroll past</h1>
              <p className="mt-1 text-sm text-zinc-600">
                Product images are pure CSS gradients. Use quick add, wishlist hearts, search, and filters.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-black/5">
                Free shipping over {formatMoney(75)}
              </div>
              <div className="rounded-2xl bg-white/90 px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5">
                {filtered.length} items
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wished={!!wishes[p.id]}
                onToggleWish={() => toggleWish(p.id)}
                onQuickAdd={() => addToCart(p.id)}
              />
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-10 text-center text-sm text-zinc-600">
              No matches. Try clearing your search or switching tags.
            </div>
          ) : null}
        </section>

        <footer className="py-10 text-center text-xs text-zinc-500">
          Built with React + Vite + Tailwind. Gradients only, no external images.
        </footer>
      </main>

      <Drawer open={cartOpen} onClose={() => setCartOpen(false)}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
            <div>
              <div className="text-sm font-semibold text-zinc-900">Cart</div>
              <div className="text-xs text-zinc-500">{cartCount} item(s)</div>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-sm ring-1 ring-black/5 transition hover:bg-zinc-50"
              aria-label="Close cart"
            >
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-auto p-5">
            {cartLines.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center">
                <div className="text-sm font-semibold text-zinc-900">Your cart is empty</div>
                <div className="mt-1 text-sm text-zinc-600">Use “Quick add” on any product card.</div>
              </div>
            ) : (
              <div className="space-y-3">
                {cartLines.map((l) => {
                  const p = products.find((x) => x.id === l.productId);
                  if (!p) return null;
                  return (
                    <div key={l.productId} className="flex gap-3 rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm ring-1 ring-black/5">
                      <div
                        className={cn(
                          "h-16 w-16 shrink-0 rounded-xl bg-gradient-to-br",
                          p.gradient.from,
                          p.gradient.via ?? "",
                          p.gradient.to
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-zinc-900">{p.name}</div>
                            <div className="text-xs text-zinc-500">{formatMoney(p.price)} each</div>
                          </div>
                          <div className="text-sm font-semibold text-zinc-900">{formatMoney(p.price * l.qty)}</div>
                        </div>

                        <div className="mt-2 flex items-center gap-2">
                          <button
                            onClick={() => setQty(p.id, l.qty - 1)}
                            className="h-9 w-9 rounded-xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5 hover:bg-zinc-50"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <div className="w-10 text-center text-sm font-semibold text-zinc-900">{l.qty}</div>
                          <button
                            onClick={() => setQty(p.id, l.qty + 1)}
                            className="h-9 w-9 rounded-xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5 hover:bg-zinc-50"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>

                          <button
                            onClick={() => setQty(p.id, 0)}
                            className="ml-auto rounded-xl px-3 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-50"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-t border-zinc-200 p-5">
            <div className="flex items-center justify-between text-sm">
              <div className="text-zinc-600">Subtotal</div>
              <div className="font-semibold text-zinc-900">{formatMoney(subtotal)}</div>
            </div>
            <div className="mt-1 text-xs text-zinc-500">Taxes and shipping calculated at checkout.</div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={clearCart}
                disabled={cartLines.length === 0}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Clear
              </button>
              <button
                disabled={cartLines.length === 0}
                className="rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/10 transition hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
