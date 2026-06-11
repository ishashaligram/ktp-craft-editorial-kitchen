import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { store, useStore, type OrderStatus } from "@/lib/store";
import ktpLogo from "@/assets/logo.png";

const LOGO_URL = ktpLogo;

export const Route = createFileRoute("/kitchen")({
  component: Kitchen,
});

function Kitchen() {
  const orders = useStore((s) => s.orders);
  const products = useStore((s) => s.products);

  const stats = useMemo(
    () => ({
      total: orders.length,
      pending: orders.filter((o) => o.status === "pending").length,
      baking: orders.filter((o) => o.status === "baking").length,
      ready: orders.filter((o) => o.status === "ready").length,
    }),
    [orders]
  );

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HEADER */}
      <header className="flex justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} className="w-10 h-10 rounded-full" />
          <div>
            <div>Kitchen OS</div>
          </div>
        </div>

        <Link to="/">← Storefront</Link>
      </header>

      {/* STATS */}
      <section className="grid grid-cols-4 gap-2 p-4">
        <Stat label="Total" value={stats.total} />
        <Stat label="Pending" value={stats.pending} />
        <Stat label="Baking" value={stats.baking} />
        <Stat label="Ready" value={stats.ready} />
      </section>

      {/* ORDERS */}
      <section className="p-4 space-y-4">
        {orders.length === 0 ? (
          <p>No orders yet</p>
        ) : (
          orders.map((o) => {
            const next =
              o.status === "pending"
                ? "baking"
                : o.status === "baking"
                ? "ready"
                : null;

            return (
              <div key={o.id} className="border p-3">
                <div>#{o.id}</div>
                <div>{o.customerName}</div>
                <div>{o.flavor}</div>

                <div className="mt-2 flex gap-2">
                  {next && (
                    <button
                      onClick={() => store.setOrderStatus(o.id, next as OrderStatus)}
                      className="bg-white text-black px-3 py-1"
                    >
                      Move → {next}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* INVENTORY */}
      <section className="p-4 grid md:grid-cols-3 gap-2">
        {products.map((p) => (
          <div key={p.id} className="border p-2">
            <img src={p.image} className="h-24 w-full object-cover" />
            <div>{p.name}</div>

            <button
              onClick={() => store.toggleStock(p.id)}
              className="mt-2 border px-2 py-1"
            >
              {p.inStock ? "In Stock" : "Out"}
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

/* ─────────── SMALL UI HELPERS ─────────── */
function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border p-3 text-center">
      <div>{label}</div>
      <div className="text-2xl">{value}</div>
    </div>
  );
}