import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { store, useStore, type OrderStatus } from "@/lib/store";
import { INITIAL_PRODUCTS} from "@/lib/products";

import ktpLogo from "@/assets/logo.png";
const LOGO_URL = ktpLogo;


export const Route = createFileRoute("/kitchen")({
  head: () => ({
    meta: [
      { title: "Kitchen — KTP Craft" },
      { name: "description", content: "KTP Craft kitchen operations dashboard." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Kitchen,
});

const STATUS_FLOW: { from: OrderStatus; to: OrderStatus; label: string }[] = [
  { from: "pending", to: "baking",  label: "Approve & Bake" },
  { from: "baking",  to: "ready",   label: "Mark Ready"     },
];

function Kitchen() {
  const orders   = useStore((s) => s.orders);
  const products = useStore((s) => s.products);

  useEffect(() => {
    if (products.length === 0) store.setProducts(INITIAL_PRODUCTS);
  }, [products.length]);

  const stats = {
    total:   orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    baking:  orders.filter((o) => o.status === "baking").length,
    ready:   orders.filter((o) => o.status === "ready").length,
  };

  return (
    <div className="min-h-screen bg-ink text-cream/90 font-sans">

      {/* ── Header ── */}
      <header className="border-b border-cream/10 px-6 md:px-12 py-6 flex items-center justify-between sticky top-0 bg-ink/95 backdrop-blur-xl z-30">
        <div className="flex items-center gap-4">
          <img
            src={LOGO_URL}
            alt="KTP"
            className="w-10 h-10 rounded-full ring-1 ring-gold/40 object-cover"
          />
          <div>
            <div className="eyebrow text-gold">Kitchen · OS</div>
            <div className="editorial text-xl">Operations Hub</div>
          </div>
        </div>
        <Link
          to="/"
          className="group bg-cream text-ink px-5 py-3 text-[10px] uppercase tracking-[0.28em] flex items-center gap-3 hover:bg-gold transition"
        >
          <span>←</span> Storefront
        </Link>
      </header>

      <main className="px-6 md:px-12 py-12 max-w-[1600px] mx-auto space-y-14">

        {/* ── Stats ── */}
        <section>
          <div className="eyebrow text-gold mb-6">— Overview</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-cream/10">
            <StatCard label="Total Orders"      value={stats.total}   />
            <StatCard label="Pending Review"    value={stats.pending} accent />
            <StatCard label="Baking"            value={stats.baking}  />
            <StatCard label="Ready for Pickup"  value={stats.ready}   />
          </div>
        </section>

        {/* ── Orders ── */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="eyebrow text-gold mb-2">— Orders</div>
              <h2 className="editorial text-3xl">Active Queue</h2>
            </div>
            <div className="text-cream/40 text-xs uppercase tracking-[0.25em]">
              {orders.length} total
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="border border-dashed border-cream/15 p-16 text-center text-cream/40">
              No orders yet. New commissions will appear here in real-time.
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => {
                const next = STATUS_FLOW.find((s) => s.from === o.status);

                return (
                  <article
                    key={o.id}
                    className="bg-chocolate/60 border border-cream/10 hover:border-gold/40 transition-colors duration-300"
                  >
                    {/* ── Top row: main order grid ── */}
                    <div className="p-6 grid md:grid-cols-12 gap-6 items-start">

                      {/* Customer */}
                      <div className="md:col-span-3">
                        <div className="font-mono text-xs text-gold mb-1">
                          #{o.id}
                        </div>
                        <div className="editorial text-xl">{o.customerName}</div>
                        <div className="text-cream/50 text-sm mt-1">{o.phone}</div>
                        <div className="text-cream/30 text-xs mt-1">
                          {new Date(o.createdAt).toLocaleString("en-IN", {
                            day: "numeric", month: "short",
                            hour: "2-digit", minute: "2-digit",
                          })}
                        </div>
                      </div>

                      {/* Cake details */}
                      <div className="md:col-span-3 text-sm space-y-1.5">
                        <div>
                          <span className="text-cream/40">Size: </span>
                          {o.size}
                        </div>
                        <div>
                          <span className="text-cream/40">Flavor: </span>
                          {o.flavor}
                        </div>
                        {o.message && (
                          <div>
                            <span className="text-cream/40">Message: </span>
                            <em className="text-cream/80">{o.message}</em>
                          </div>
                        )}
                      </div>

                      {/* Pickup */}
                      <div className="md:col-span-2 text-sm">
                        <div className="text-cream/40 text-xs uppercase tracking-wider mb-1">
                          Pickup
                        </div>
                        <div>{o.pickupDate}</div>
                        <div className="text-cream/60">{o.pickupTime}</div>
                      </div>

                      {/* Status badge */}
                      <div className="md:col-span-2 flex items-start">
                        <StatusBadge status={o.status} />
                      </div>

                      {/* Action buttons */}
                      <div className="md:col-span-2 flex flex-col gap-2">
                        {next && (
                          <button
                            onClick={() => store.setOrderStatus(o.id, next.to)}
                            className="bg-gold text-ink px-4 py-2 text-[10px] uppercase tracking-[0.22em] hover:bg-cream transition-colors duration-300"
                          >
                            {next.label}
                          </button>
                        )}
                        {o.status === "pending" && (
                          <button
                            onClick={() =>
                              store.setOrderStatus(o.id, "rejected")
                            }
                            className="border border-cream/20 px-4 py-2 text-[10px] uppercase tracking-[0.22em] hover:border-amber hover:text-amber transition-colors duration-300"
                          >
                            Reject
                          </button>
                        )}
                        {o.status === "ready" && (
                          <div className="text-gold text-[10px] uppercase tracking-[0.22em] text-center pt-2">
                            Awaiting pickup
                          </div>
                        )}
                      </div>
                    </div>

                    {/* ── Expanded detail row: notes + inspiration image ── */}
                    {(o.notes || o.inspirationImage) && (
                      <div className="border-t border-cream/10 px-6 py-5 grid md:grid-cols-12 gap-6 items-start">

                        {/* Design notes */}
                        {o.notes && (
                          <div className={o.inspirationImage ? "md:col-span-8" : "md:col-span-12"}>
                            <div className="text-cream/40 text-xs uppercase tracking-wider mb-2">
                              Design Notes
                            </div>
                            <p className="text-cream/70 text-sm leading-relaxed italic border-l-2 border-gold/30 pl-4">
                              {o.notes}
                            </p>
                          </div>
                        )}

                        {/* ✅ Inspiration image — renders the base64 data-URL
                             stored when the customer uploaded their file.
                             No external hosting needed — works 100% locally. */}
                        {o.inspirationImage && (
                          <div className={o.notes ? "md:col-span-4" : "md:col-span-12"}>
                            <div className="text-cream/40 text-xs uppercase tracking-wider mb-3">
                              Customer Inspiration
                            </div>
                            <div className="relative group overflow-hidden">
                              <img
                                src={o.inspirationImage}
                                alt={`Inspiration for ${o.customerName}`}
                                className="w-full max-w-[280px] aspect-[4/3] object-cover border border-cream/10 group-hover:border-gold/40 transition-colors duration-300"
                              />
                              {/* subtle overlay with filename */}
                              {o.inspirationName && (
                                <div className="absolute bottom-0 left-0 right-0 max-w-[280px] bg-ink/70 backdrop-blur-sm px-3 py-1.5">
                                  <p className="text-cream/60 text-[10px] truncate">
                                    {o.inspirationName}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* ── Inventory ── */}
        <section>
          <div className="eyebrow text-gold mb-6">— Inventory</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-chocolate/60 border border-cream/10 p-5 flex items-center gap-4"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="w-16 h-16 object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="editorial text-lg truncate">{p.name}</div>
                  <div className="text-cream/40 text-xs uppercase tracking-wider">
                    {p.category}
                  </div>
                </div>
                <button
                  onClick={() => store.toggleStock(p.id)}
                  className={`px-3 py-2 text-[10px] uppercase tracking-[0.2em] transition flex-shrink-0 ${
                    p.inStock
                      ? "bg-gold text-ink hover:bg-cream"
                      : "border border-cream/20 text-cream/50 hover:border-gold hover:text-gold"
                  }`}
                >
                  {p.inStock ? "In Stock" : "Out"}
                </button>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

/* ── Sub-components ── */

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div className={`p-8 ${accent ? "bg-plum" : "bg-chocolate"}`}>
      <div className="eyebrow text-gold/80 mb-3">{label}</div>
      <div className="editorial text-5xl md:text-6xl text-cream tabular-nums">
        {value.toString().padStart(2, "0")}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, { label: string; cls: string }> = {
    pending:  { label: "Pending Review",    cls: "bg-cream/10 text-cream"                          },
    baking:   { label: "Baking",            cls: "bg-amber/20 text-amber border border-amber/40"   },
    ready:    { label: "Ready for Pickup",  cls: "bg-gold text-ink"                                },
    rejected: { label: "Rejected",          cls: "bg-plum/40 text-cream/60 line-through"           },
  };
  const s = map[status];
  return (
    <span
      className={`inline-block px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] ${s.cls}`}
    >
      {s.label}
    </span>
  );
}