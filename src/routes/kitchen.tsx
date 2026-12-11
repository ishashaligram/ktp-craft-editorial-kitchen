
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useStore, type OrderStatus } from "@/lib/store";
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

const STATUS_MAP: Partial<Record<OrderStatus, { to: OrderStatus; label: string }>> = {
  pending: { to: "baking", label: "Approve & Bake" },
  baking: { to: "ready", label: "Mark Ready" },
};

function Kitchen() {
  const orders = useStore((s) => s.orders);
  const products = useStore((s) => s.products);
  const setOrderStatus = useStore((s) => s.setOrderStatus);
  const toggleStock = useStore((s) => s.toggleStock);

  const stats = useMemo(() => {
    let pending = 0, baking = 0, ready = 0;
    for (const o of orders) {
      if (o.status === "pending") pending++;
      else if (o.status === "baking") baking++;
      else if (o.status === "ready") ready++;
    }
    return { total: orders.length, pending, baking, ready };
  }, [orders]);

  return (
    <div className="min-h-screen bg-ink text-cream/90 font-sans">

      {/* HEADER */}
      <header className="border-b border-cream/10 px-4 sm:px-6 md:px-12 py-4 sm:py-6 flex items-center justify-between gap-3 sticky top-0 bg-ink/95 backdrop-blur-xl z-30">
        <div className="flex items-center gap-4">
          <img
            src={LOGO_URL}
            alt="KTP"
            loading="lazy"
            decoding="async"
            className="w-10 h-10 rounded-full ring-1 ring-gold/40 object-cover"
          />
          <div>
            <div className="eyebrow text-gold">Kitchen · OS</div>
            <div className="editorial text-xl">Operations Hub</div>
          </div>
        </div>
        <Link
          to="/"
          className="group bg-cream text-ink px-3 sm:px-5 py-3 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.28em] flex items-center gap-2 sm:gap-3 hover:bg-gold transition whitespace-nowrap"
        >
          ← Storefront
        </Link>
      </header>

      <main className="px-4 sm:px-6 md:px-12 py-8 sm:py-12 max-w-screen-2xl mx-auto space-y-14">

        {/* STATS */}
        <section>
          <div className="eyebrow text-gold mb-6">— Overview</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-cream/10">
            <StatCard label="Total Orders" value={stats.total} />
            <StatCard label="Pending Review" value={stats.pending} accent />
            <StatCard label="Baking" value={stats.baking} />
            <StatCard label="Ready" value={stats.ready} />
          </div>
        </section>

        {/* ORDERS */}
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
              No orders yet.
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => {
                const next = STATUS_MAP[o.status];
                return (
                  <article
                    key={o.id}
                    className="bg-chocolate/60 border border-cream/10 hover:border-gold/40 transition-colors duration-300"
                  >
                    <div className="p-4 sm:p-6 grid md:grid-cols-12 gap-6 items-start">

                      {/* Customer */}
                      <div className="md:col-span-3">
                        <div className="font-mono text-xs text-gold mb-1">#{o.id}</div>
                        <div className="editorial text-xl">{o.customerName}</div>
                        <div className="text-cream/50 text-sm">{o.phone}</div>
                        {o.message && (
                          <div className="mt-2 text-cream/60 text-xs italic border-l-2 border-gold/30 pl-2">
                            "{o.message}"
                          </div>
                        )}
                        {o.notes && (
                          <div className="mt-1 text-cream/40 text-xs">
                            Note: {o.notes}
                          </div>
                        )}
                      </div>

                      {/* Cake details */}
                      <div className="md:col-span-3 text-sm space-y-1">
                        <div>Size: <span className="text-cream">{o.size}</span></div>
                        <div>Flavor: <span className="text-cream">{o.flavor}</span></div>
                      </div>

                      {/* Pickup */}
                      <div className="md:col-span-2 text-sm space-y-1">
                        <div className="text-cream">{o.pickupDate}</div>
                        <div className="text-cream/60">{o.pickupTime}</div>
                      </div>

                      {/* Status */}
                      <div className="md:col-span-2">
                        <StatusBadge status={o.status} />
                      </div>

                      {/* Actions */}
                      <div className="md:col-span-2 flex flex-row md:flex-col gap-2">
                        {next && (
                          <button
                            onClick={() => setOrderStatus(o.id, next.to)}
                            className="flex-1 bg-gold text-ink px-4 py-2 text-[10px] uppercase tracking-widest hover:bg-gold/80 transition"
                          >
                            {next.label}
                          </button>
                        )}
                        <button
                          onClick={() => setOrderStatus(o.id, "rejected")}
                          className="flex-1 border border-cream/20 text-cream/40 px-4 py-2 text-[10px] uppercase tracking-widest hover:border-red-400/60 hover:text-red-400 transition"
                        >
                          Reject
                        </button>
                      </div>
                    </div>

                    {/* INSPIRATION IMAGE */}
                    {o.inspirationImage && (
                      <div className="border-t border-cream/10 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start gap-4">
                        <div className="text-xs text-gold uppercase tracking-widest pt-1 shrink-0">
                          Inspiration
                        </div>
                        <div className="flex items-start gap-3">
                          <InspirationImage src={o.inspirationImage} name={o.inspirationName} />
                          {o.inspirationName && (
                            <div className="text-cream/50 text-xs pt-1">{o.inspirationName}</div>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* INVENTORY */}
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
                  decoding="async"
                  className="w-16 h-16 object-cover"
                />
                <div className="flex-1">
                  <div className="editorial text-lg">{p.name}</div>
                  <div className="text-cream/40 text-xs">{p.category}</div>
                </div>
                <button
                  onClick={() => toggleStock(p.id)}
                  className={`text-[10px] px-3 py-2 border transition ${
                    p.inStock
                      ? "border-gold/40 text-gold hover:bg-gold/10"
                      : "border-cream/20 text-cream/30 hover:border-cream/40"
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

/* ── Inspiration image with lightbox ── */
function InspirationImage({ src, name }: { src: string; name?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <img
        src={src}
        alt={name ?? "Inspiration"}
        onClick={() => setOpen(true)}
        className="w-24 h-24 object-cover cursor-zoom-in border border-cream/20 hover:border-gold/50 transition"
      />
      {open && (
        <div
          className="fixed inset-0 z-50 bg-ink/90 flex items-center justify-center p-8"
          onClick={() => setOpen(false)}
        >
          <img
            src={src}
            alt={name ?? "Inspiration"}
            className="max-w-full max-h-full object-contain border border-cream/20"
          />
          <button
            className="absolute top-6 right-6 text-cream/60 hover:text-cream text-2xl"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}

/* ── Sub-components ── */
function StatCard({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`p-5 sm:p-8 ${accent ? "bg-plum" : "bg-chocolate"}`}>
      <div className="text-gold text-xs mb-2">{label}</div>
      <div className="text-4xl sm:text-5xl text-cream">{value}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, string> = {
    pending: "text-cream",
    baking: "text-amber-400",
    ready: "text-gold",
    rejected: "text-red-400/60",
  };
  return <span className={`text-xs uppercase tracking-widest ${map[status]}`}>{status}</span>;
}
