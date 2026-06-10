import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Reveal, Parallax } from "@/components/Reveal";
import { store, useStore, type Order } from "@/lib/store";
import { INITIAL_PRODUCTS,IMG } from "@/lib/products";
import ktpLogo from "@/assets/logo.png";
const LOGO_URL = ktpLogo;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KTP Craft — Cakes, Chocolates & More" },
      {
        name: "description",
        content:
          "Artisan cakes, chocolates and desserts from Mulund, Mumbai. For moments big, small, and ordinary.",
      },
      { property: "og:title", content: "KTP Craft — Cakes, Chocolates & More" },
      { property: "og:description", content: "Artisan bakery in Mulund, Mumbai." },
      { property: "og:image", content: IMG.chocolateSensation },
    ],
  }),
  component: Storefront,
});

const CATEGORIES = [
  "All",
  "Cakes",
  "Cheesecakes",
  "Pastries",
  "Jar Desserts",
  "Petits Fours",
] as const;

function Storefront() {
  const products = useStore((s) => s.products);
  useEffect(() => {
    if (products.length === 0) store.setProducts(INITIAL_PRODUCTS);
  }, [products.length]);

  return (
    <div className="bg-cream text-ink overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <Story />
      <Collection />
      <ImmersiveGallery />
      <CustomCake />
      <Testimonials />
      <Contact />
      <Footer />
      <KitchenToggle />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-xl border-b border-ink/5 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={LOGO_URL}
            alt="KTP Craft"
            className="w-10 h-10 rounded-full object-cover ring-1 ring-ink/10"
          />
          <span className="editorial text-xl tracking-tight hidden sm:block">
            ktp craft
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-[12px] uppercase tracking-[0.22em] text-ink/70">
          <a href="#story" className="hover:text-ink transition">Story</a>
          <a href="#collection" className="hover:text-ink transition">Collection</a>
          <a href="#gallery" className="hover:text-ink transition">Gallery</a>
          <a href="#custom" className="hover:text-ink transition">Custom</a>
          <a href="#contact" className="hover:text-ink transition">Contact</a>
        </nav>
        <a
          href="#custom"
          className="hidden md:inline-block text-[11px] uppercase tracking-[0.25em] border-b border-ink pb-1 hover:text-gold hover:border-gold transition-colors"
        >
          Order
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-chocolate">
      <div className="absolute inset-0">
        <img
          src={IMG.chocolateSensation}
          alt=""
          className="w-full h-full object-cover ken-burns opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-chocolate/40 via-chocolate/20 to-chocolate/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-chocolate/60 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-between max-w-[1600px] mx-auto px-6 md:px-12 pt-32 pb-12">
        <div className="flex items-center justify-between text-cream/70 text-[11px] uppercase tracking-[0.3em] fade-up">
          <span>Est. Mulund · Mumbai</span>
          <span className="hidden md:inline">N 19.17° · E 72.94°</span>
        </div>

        <div className="max-w-5xl">
          <div
            className="eyebrow text-gold mb-8 fade-up"
            style={{ animationDelay: "200ms" }}
          >
            Volume 01 — The Craft Issue
          </div>
          <h1
            className="editorial text-cream text-[14vw] md:text-[10vw] lg:text-[9.5rem] leading-[0.88] fade-up"
            style={{ animationDelay: "400ms" }}
          >
            Cakes,
            <br />
            <span className="italic font-light text-parchment">Chocolates</span>
            <br />
            <span className="text-gold">& More.</span>
          </h1>
          <div
            className="mt-10 grid md:grid-cols-2 gap-8 max-w-3xl fade-up"
            style={{ animationDelay: "700ms" }}
          >
            <p className="text-cream/85 text-lg md:text-xl font-light leading-relaxed">
              For moments big, small, and ordinary. Taste comes first — a
              single, uncompromising line that has guided every batch since day
              one.
            </p>
            <div className="flex flex-wrap gap-3 items-end">
              <a
                href="#collection"
                className="group inline-flex items-center gap-3 bg-cream text-ink px-7 py-4 text-[11px] uppercase tracking-[0.28em] hover:bg-gold transition-colors duration-500"
              >
                Explore Collection
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#custom"
                className="inline-flex items-center gap-3 border border-cream/40 text-cream px-7 py-4 text-[11px] uppercase tracking-[0.28em] hover:border-gold hover:text-gold transition-colors duration-500"
              >
                Custom Cake
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between text-cream/60 text-[11px] uppercase tracking-[0.3em]">
          <div className="flex items-center gap-3">
            <span className="w-12 h-px bg-cream/40" />
            <span>Scroll</span>
          </div>
          <img
            src={LOGO_URL}
            alt="KTP"
            className="w-16 h-16 rounded-full ring-1 ring-gold/40 hidden md:block"
          />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = [
    "Artisan","•","Handmade","•","Small-batch","•",
    "Mulund","•","Mumbai","•","Since Day One","•",
  ];
  const line = [...words, ...words, ...words, ...words];
  return (
    <div className="bg-plum text-cream overflow-hidden py-8 border-y border-cream/10">
      <div className="flex marquee whitespace-nowrap">
        {line.map((w, i) => (
          <span key={i} className="editorial text-4xl md:text-6xl mx-6 italic font-light">
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

function Story() {
  return (
    <section id="story" className="relative py-32 md:py-48 bg-cream overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="editorial text-ink/[0.04] text-[24vw] md:text-[18vw] font-bold leading-none">
          CRAFT
        </span>
      </div>
      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-10 items-center">
        <Reveal className="md:col-span-6">
          <Parallax speed={0.08}>
            <div className="aspect-[4/5] overflow-hidden bg-parchment">
              <img
                src={IMG.tiramisu}
                alt="Tiramisu close-up"
                className="w-full h-full object-cover"
              />
            </div>
          </Parallax>
        </Reveal>
        <Reveal delay={150} className="md:col-span-6 md:pl-12">
          <div className="eyebrow text-gold mb-6">— The Story</div>
          <h2 className="editorial text-5xl md:text-7xl mb-8 leading-[0.95]">
            A bakery built on <em className="font-light">one</em> uncompromising
            line.
          </h2>
          <p className="text-ink/75 text-lg leading-relaxed mb-6 max-w-xl">
            KTP Craft began in a Mulund kitchen with a single belief — that
            taste should come before everything else. No shortcuts. No fillers.
            Just the slow patience of an artisan kitchen.
          </p>
          <p className="text-ink/60 leading-relaxed mb-10 max-w-xl">
            Today, every cake, chocolate and dessert is still made by hand, in
            small batches, with ingredients we'd serve at our own table.
            Bespoke designs for weddings, birthdays, and the small Tuesday
            evenings that deserve celebrating too.
          </p>
          <div className="grid grid-cols-3 gap-6 border-t border-ink/10 pt-8 max-w-md">
            <Stat n="07" label="Years of craft" />
            <Stat n="40+" label="Custom designs" />
            <Stat n="01" label="Studio · Mulund" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="editorial text-3xl md:text-4xl text-plum">{n}</div>
      <div className="eyebrow text-ink/50 mt-2">{label}</div>
    </div>
  );
}

function Collection() {
  const products = useStore((s) => s.products);
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered = useMemo(
    () =>
      cat === "All" ? products : products.filter((p) => p.category === cat),
    [products, cat]
  );

  return (
    <section id="collection" className="bg-parchment py-32 md:py-48">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="eyebrow text-gold mb-4">— Signature Collection</div>
              <h2 className="editorial text-5xl md:text-7xl max-w-2xl leading-[0.95]">
                The house, <em className="font-light">curated.</em>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.22em] border transition-all duration-300 ${
                    cat === c
                      ? "bg-ink text-cream border-ink"
                      : "border-ink/20 text-ink/70 hover:border-ink hover:text-ink"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <article className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden bg-cream mb-5 relative">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 eyebrow bg-cream/90 backdrop-blur px-3 py-1.5 text-ink">
                    {p.category}
                  </div>
                  <div
                    className={`absolute top-4 right-4 eyebrow px-3 py-1.5 ${
                      p.inStock ? "bg-ink text-cream" : "bg-gold/90 text-ink"
                    }`}
                  >
                    {p.inStock ? "Available" : "Sold out"}
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="editorial text-2xl">{p.name}</h3>
                  <div className="text-ink/80 font-medium tabular-nums whitespace-nowrap">
                    ₹ {p.price.toLocaleString("en-IN")}
                  </div>
                </div>
                <p className="text-ink/60 mt-2 leading-relaxed">{p.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImmersiveGallery() {
  const tiles = [
    { src: IMG.koreanBun,        label: "Korean Bun",  sub: "कोरिअन बन",       tall: false },
    { src: IMG.bomboloni,        label: "Bomboloni",   sub: "बंबोलोनी",          tall: true  },
    { src: IMG.macarons,         label: "Macaron",     sub: "मॅकरून",            tall: false },
    { src: IMG.chocolateTexture, label: "Texture",     sub: "Detail · 0.1",     tall: true  },
    { src: IMG.jarDesserts,      label: "Jar Trilogy", sub: "Trio · seasonal",  tall: false },
    { src: IMG.mangoCake,        label: "Alphonso",    sub: "Mango · Summer",   tall: true  },
  ];
  return (
    <section
      id="gallery"
      className="relative bg-ink text-cream py-32 md:py-48 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20">
            <div>
              <div className="eyebrow text-gold mb-4">— Immersive</div>
              <h2 className="editorial text-5xl md:text-8xl leading-[0.9] max-w-3xl">
                Editorial,
                <br />
                <em className="font-light text-parchment">always.</em>
              </h2>
            </div>
            <p className="text-cream/60 max-w-sm leading-relaxed">
              A scrolling field of details — the small things that make the
              whole. Photographed in studio, untouched.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {tiles.map((t, i) => (
            <Reveal key={i} delay={i * 100} className={t.tall ? "row-span-2" : ""}>
              <div
                className={`relative overflow-hidden group ${
                  t.tall ? "aspect-[3/5]" : "aspect-[4/5]"
                }`}
              >
                <img
                  src={t.src}
                  alt={t.label}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                  <div className="eyebrow text-gold/90 mb-1">{t.sub}</div>
                  <div className="editorial text-2xl md:text-4xl">{t.label}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
//  CUSTOM CAKE FORM
// ─────────────────────────────────────────────────────────────────
function CustomCake() {
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    size: "6 inch",
    flavor: "Chocolate",
    message: "",
    notes: "",
    pickupDate: "",
    pickupTime: "",
    inspirationName: "",
    // ✅ stores the base64 data-URL so it survives across components
    //    and renders in the Kitchen dashboard without any hosting
    inspirationImage: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Order | null>(null);
  // local preview URL for the upload zone thumbnail
  const [previewSrc, setPreviewSrc] = useState<string>("");

  const update = (k: string, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  // ✅ FileReader converts the picked file to a base64 data-URL.
  //    This means the image is stored entirely in memory/state —
  //    no CDN, no hosting needed. Works locally and in production.
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreviewSrc(URL.createObjectURL(file)); // fast local preview
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setForm((f) => ({
        ...f,
        inspirationImage: base64,   // ✅ full base64 → goes into order → Kitchen shows it
        inspirationName: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.customerName.trim().length < 2) e.customerName = "Please enter your name";
    if (!/^[0-9+\s-]{8,15}$/.test(form.phone.trim())) e.phone = "Valid phone required";
    if (!form.pickupDate) e.pickupDate = "Pick a date";
    if (!form.pickupTime) e.pickupTime = "Pick a time";
    if (form.message.length > 200) e.message = "Max 200 chars";
    if (form.notes.length > 500) e.notes = "Max 500 chars";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // ✅ store.addOrder receives the full form including inspirationImage
    const order = store.addOrder(form);
    setSubmitted(order);
    // reset form
    setForm({
      customerName: "", phone: "", size: "6 inch", flavor: "Chocolate",
      message: "", notes: "", pickupDate: "", pickupTime: "",
      inspirationName: "", inspirationImage: "",
    });
    setPreviewSrc("");
  };

  const whatsappLink = (o: Order) => {
    const text =
      `*New KTP Craft Order*%0A%0A` +
      `Order ID: ${o.id}%0A` +
      `Name: ${o.customerName}%0A` +
      `Phone: ${o.phone}%0A` +
      `Cake Size: ${o.size}%0A` +
      `Flavor: ${o.flavor}%0A` +
      `Message: ${o.message || "—"}%0A` +
      `Notes: ${o.notes || "—"}%0A` +
      `Pickup: ${o.pickupDate} at ${o.pickupTime}%0A` +
      (o.inspirationName ? `Inspiration file: ${o.inspirationName}` : "");
    return `https://wa.me/919594810887?text=${text}`;
  };

  return (
    <section
      id="custom"
      className="bg-plum text-cream py-32 md:py-48 relative overflow-hidden"
    >
      <div className="absolute -right-32 top-20 editorial text-gold/10 text-[20rem] leading-none select-none pointer-events-none hidden md:block">
        ktp
      </div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 relative">
        {/* Left info panel */}
        <Reveal className="md:col-span-5">
          <div className="eyebrow text-gold mb-6">— Custom Cake</div>
          <h2 className="editorial text-5xl md:text-7xl mb-8 leading-[0.95]">
            Commission a <em className="font-light">one of one.</em>
          </h2>
          <p className="text-cream/70 leading-relaxed mb-10 max-w-md">
            Send us the brief — flavour, occasion, the picture in your head.
            We'll write back within a day with a quote and a sketch.
          </p>
          <div className="border-t border-cream/15 pt-8 space-y-3 text-cream/70 text-sm">
            <div className="flex justify-between">
              <span className="eyebrow text-gold/80">Lead time</span>
              <span>48 — 72 hrs</span>
            </div>
            <div className="flex justify-between">
              <span className="eyebrow text-gold/80">Pickup</span>
              <span>Mulund Studio</span>
            </div>
            <div className="flex justify-between">
              <span className="eyebrow text-gold/80">Whatsapp</span>
              <span>+91 95948 10887</span>
            </div>
          </div>
        </Reveal>

        {/* Right form */}
        <Reveal delay={150} className="md:col-span-7">
          <form onSubmit={submit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" error={errors.customerName}>
                <input
                  value={form.customerName}
                  onChange={(e) => update("customerName", e.target.value)}
                  maxLength={100}
                  placeholder="Your full name"
                  className={inputCls}
                />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  maxLength={15}
                  placeholder="+91 98765 43210"
                  className={inputCls}
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Cake Size">
                <select
                  value={form.size}
                  onChange={(e) => update("size", e.target.value)}
                  className={inputCls}
                >
                  {["6 inch", "8 inch", "10 inch", "12 inch", "Tiered"].map(
                    (s) => <option key={s}>{s}</option>
                  )}
                </select>
              </Field>
              <Field label="Flavor">
                <select
                  value={form.flavor}
                  onChange={(e) => update("flavor", e.target.value)}
                  className={inputCls}
                >
                  {[
                    "Chocolate","Vanilla Bean","Red Velvet","Tiramisu",
                    "Alphonso Mango","Berry Cheesecake","Other",
                  ].map((f) => <option key={f}>{f}</option>)}
                </select>
              </Field>
            </div>

            <Field label="Cake Message" error={errors.message}>
              <input
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                maxLength={200}
                placeholder="e.g. Happy Birthday Anya"
                className={inputCls}
              />
            </Field>

            <Field label="Design Notes" error={errors.notes}>
              <textarea
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                maxLength={500}
                rows={3}
                placeholder="Colours, theme, allergies…"
                className={inputCls}
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Pickup Date" error={errors.pickupDate}>
                <input
                  type="date"
                  value={form.pickupDate}
                  onChange={(e) => update("pickupDate", e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="Pickup Time" error={errors.pickupTime}>
                <input
                  type="time"
                  value={form.pickupTime}
                  onChange={(e) => update("pickupTime", e.target.value)}
                  className={inputCls}
                />
              </Field>
            </div>

            {/* ── Inspiration Image Upload ── */}
            <Field label="Inspiration Image (optional)">
              <label
                htmlFor="inspo-upload"
                className={`
                  flex flex-col items-center justify-center gap-3 cursor-pointer
                  border border-dashed border-cream/30 hover:border-gold
                  transition-colors duration-300 rounded-sm p-6 text-center
                  ${previewSrc ? "border-gold/60" : ""}
                `}
              >
                {previewSrc ? (
                  /* ── preview thumbnail after file is picked ── */
                  <div className="flex flex-col items-center gap-3 w-full">
                    <img
                      src={previewSrc}
                      alt="Inspiration preview"
                      className="w-40 h-40 object-cover rounded-sm border border-cream/20"
                    />
                    <span className="text-cream/50 text-xs truncate max-w-full px-4">
                      {form.inspirationName}
                    </span>
                    <span className="eyebrow text-gold/70 text-[10px]">
                      Click to change
                    </span>
                  </div>
                ) : (
                  /* ── empty state ── */
                  <>
                    <span className="text-3xl" aria-hidden="true">📷</span>
                    <div>
                      <p className="text-cream/70 text-sm">
                        Drop your inspiration image here
                      </p>
                      <p className="text-cream/40 text-xs mt-1">
                        PNG, JPG, WEBP — any size
                      </p>
                    </div>
                    <span className="eyebrow border border-cream/30 px-4 py-2 text-[10px] hover:border-gold hover:text-gold transition-colors">
                      Browse files
                    </span>
                  </>
                )}
              </label>
              {/* hidden real input wired to the label above */}
              <input
                id="inspo-upload"
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="sr-only"
              />
            </Field>

            <button
              type="submit"
              className="group w-full bg-gold text-ink px-8 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-cream transition-colors duration-500 flex items-center justify-center gap-3"
            >
              Submit Commission
              <span className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </button>
          </form>
        </Reveal>
      </div>

      {/* ── Confirmation Modal ── */}
      {submitted && (
        <div
          className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-xl flex items-center justify-center p-4 fade-up"
          onClick={() => setSubmitted(null)}
        >
          <div
            className="bg-cream text-ink max-w-lg w-full p-10 md:p-14 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="eyebrow text-gold mb-6">— Order Received</div>
            <h3 className="editorial text-4xl md:text-5xl mb-4">
              Thank you, {submitted.customerName.split(" ")[0]}.
            </h3>
            <p className="text-ink/65 mb-2">Your commission is in our queue.</p>
            <p className="text-ink/50 text-sm mb-8">
              Reference{" "}
              <span className="font-mono text-ink">#{submitted.id}</span> ·
              pickup {submitted.pickupDate} at {submitted.pickupTime}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink(submitted)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-ink text-cream px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-center hover:bg-plum transition"
              >
                Send via WhatsApp
              </a>
              <button
                onClick={() => setSubmitted(null)}
                className="flex-1 border border-ink/30 px-6 py-4 text-[11px] uppercase tracking-[0.25em] hover:border-ink transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const inputCls =
  "w-full bg-transparent border-b border-cream/25 focus:border-gold outline-none py-3 text-cream placeholder:text-cream/30 transition-colors";

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="eyebrow text-gold/80 block mb-2">{label}</span>
      {children}
      {error && <span className="text-amber text-xs mt-1 block">{error}</span>}
    </label>
  );
}

function Testimonials() {
  const items = [
    {
      quote: "A cake that genuinely tasted as good as it looked. Rare.",
      author: "Aanya R.",
      role: "Wedding · 2025",
    },
    {
      quote: "The chocolate sensation ruined every other chocolate cake for me.",
      author: "Vikram S.",
      role: "Birthday",
    },
    {
      quote:
        "They listened, sketched, then delivered something better than I'd imagined.",
      author: "Maya & Arjun",
      role: "Anniversary",
    },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <section className="bg-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        <Reveal>
          <div className="eyebrow text-gold mb-10">— In their words</div>
          <div className="relative min-h-[280px] md:min-h-[220px]">
            {items.map((t, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  idx === i
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
              >
                <blockquote className="editorial text-3xl md:text-5xl lg:text-6xl italic font-light leading-[1.15] text-ink">
                  "{t.quote}"
                </blockquote>
                <div className="mt-10 eyebrow text-ink/60">
                  {t.author}{" "}
                  <span className="text-ink/30">/</span> {t.role}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 justify-center mt-12">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-px transition-all duration-500 ${
                  idx === i ? "w-16 bg-ink" : "w-8 bg-ink/20"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="bg-chocolate text-cream py-32 md:py-48 relative"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-7">
          <div className="eyebrow text-gold mb-6">— Visit</div>
          <h2 className="editorial text-5xl md:text-8xl leading-[0.92] mb-10">
            Mulund.
            <br />
            <em className="font-light text-parchment">Mumbai.</em>
          </h2>
          <div className="aspect-[16/9] overflow-hidden border border-cream/10">
            <iframe
              title="KTP Craft location"
              src="https://www.google.com/maps?q=Mulund,Mumbai&output=embed"
              className="w-full h-full grayscale contrast-125"
              loading="lazy"
            />
          </div>
        </Reveal>
        <Reveal delay={150} className="md:col-span-5 space-y-10">
          <Info label="Studio" value={<>Mulund (West)<br />Mumbai, Maharashtra</>} />
          <Info label="Phone" value="+91 95948 10887" />
          <Info label="Hours" value={<>Tue — Sun<br />10:00 — 20:00</>} />
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="https://wa.me/919594810887"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold text-ink px-7 py-4 text-[11px] uppercase tracking-[0.28em] text-center hover:bg-cream transition"
            >
              WhatsApp Us
            </a>
            <a
              href="https://instagram.com/ktpcraft"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cream/30 px-7 py-4 text-[11px] uppercase tracking-[0.28em] text-center hover:border-gold hover:text-gold transition"
            >
              @ktpcraft
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="border-t border-cream/15 pt-6">
      <div className="eyebrow text-gold mb-3">{label}</div>
      <div className="text-cream/85 text-xl font-light leading-snug">{value}</div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-cream/60 py-14 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] uppercase tracking-[0.25em]">
        <div className="flex items-center gap-3">
          <img
            src={LOGO_URL}
            alt="KTP Craft"
            className="w-8 h-8 rounded-full"
          />
          <span>ktp craft</span>
        </div>
        <div>© {new Date().getFullYear()} — All rights reserved</div>
        <div>Crafted in Mulund, Mumbai</div>
      </div>
    </footer>
  );
}

function KitchenToggle() {
  return (
    <Link
      to="/kitchen"
      className="fixed bottom-6 right-6 z-50 group bg-ink text-cream px-5 py-3 text-[10px] uppercase tracking-[0.28em] flex items-center gap-3 hover:bg-gold hover:text-ink transition-colors duration-500 shadow-2xl"
    >
      <span
        className="w-1.5 h-1.5 rounded-full bg-gold group-hover:bg-ink animate-pulse"
        aria-hidden="true"
      />
      Kitchen Dashboard
    </Link>
  );
}