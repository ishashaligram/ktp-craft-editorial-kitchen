import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { useStore, type OrderStatus } from "@/lib/store";
import { INITIAL_PRODUCTS } from "@/lib/products";    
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
  { from: "pending", to: "baking", label: "Approve & Bake" },
  { from: "baking", to: "ready", label: "Mark Ready" },
];

function Kitchen() {
  const orders = useStore((s) => s.orders);
  const products = useStore((s) => s.products);
const setOrderStatus = useStore((s) => s.setOrderStatus);
const toggleStock = useStore((s) => s.toggleStock);
  const stats = useMemo(() => {
  let pending = 0;
  let baking = 0;
  let ready = 0;

  for (let i = 0; i < orders.length; i++) {
    const s = orders[i].status;
    if (s === "pending") pending++;
    else if (s === "baking") baking++;
    else if (s === "ready") ready++;
  }

  return {
    total: orders.length,
    pending,
    baking,
    ready,
  };
}, [orders]);
const STATUS_MAP: Partial<Record<OrderStatus, { to: OrderStatus; label: string }>> = {
  pending: { to: "baking", label: "Approve & Bake" },
  baking: { to: "ready", label: "Mark Ready" },
};

  return (
    <div className="min-h-screen bg-ink text-cream/90 font-sans">

      {/* HEADER */}
      <header className="border-b border-cream/10 px-6 md:px-12 py-6 flex items-center justify-between sticky top-0 bg-ink/95 backdrop-blur-xl z-30">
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
          className="group bg-cream text-ink px-5 py-3 text-[10px] uppercase tracking-[0.28em] flex items-center gap-3 hover:bg-gold transition"
        >
          ← Storefront
        </Link>
      </header>

      <main className="px-6 md:px-12 py-12 max-w-[1600px] mx-auto space-y-14">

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
  const next = o.status ? STATUS_MAP[o.status] : undefined;

                return (
                  <article
                    key={o.id}
                    className="bg-chocolate/60 border border-cream/10 hover:border-gold/40 transition-colors duration-300"
                  >
                    <div className="p-6 grid md:grid-cols-12 gap-6 items-start">

                      <div className="md:col-span-3">
                        <div className="font-mono text-xs text-gold mb-1">
                          #{o.id}
                        </div>
                        <div className="editorial text-xl">{o.customerName}</div>
                        <div className="text-cream/50 text-sm">{o.phone}</div>
                      </div>

                      <div className="md:col-span-3 text-sm">
                        <div>Size: {o.size}</div>
                        <div>Flavor: {o.flavor}</div>
                      </div>

                      <div className="md:col-span-2 text-sm">
                        <div>{o.pickupDate}</div>
                        <div>{o.pickupTime}</div>
                      </div>

                      <div className="md:col-span-2">
                        <StatusBadge status={o.status} />
                      </div>

                      <div className="md:col-span-2 flex flex-col gap-2">
                        {next && (
  <button
    onClick={() => setOrderStatus(o.id, next.to)}
                            className="bg-gold text-ink px-4 py-2 text-[10px] uppercase"
                          >
                            {next.label}
                          </button>
                        )}
                      </div>
                    </div>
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
                  className="text-[10px] px-3 py-2 border"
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

/* COMPONENTS */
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
      <div className="text-gold text-xs mb-2">{label}</div>
      <div className="text-5xl text-cream">{value}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, string> = {
    pending: "text-cream",
    baking: "text-amber",
    ready: "text-gold",
    rejected: "text-gray-500",
  };

  return <span className={`text-xs uppercase ${map[status]}`}>{status}</span>;
}