import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, useRef } from "react";
import { Reveal, Parallax } from "@/components/Reveal";
import { useStore, type Order } from "@/lib/store";
import { INITIAL_PRODUCTS, IMG } from "@/lib/products";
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

// ─── Cake Configurator Types & Data ──────────────────────────────
type CakeSize   = "6 inch" | "8 inch" | "10 inch" | "12 inch" | "Tiered";
type FlavorCat  = "classic" | "signature" | "cheesecake" | "seasonal";
type FinishType = "standard" | "semi-fondant" | "full-custom";

interface Flavor       { name: string; category: FlavorCat; surcharge: number }
interface FinishOption { id: FinishType; label: string; tagline: string; features: string[]; surcharge: number }

const SIZES: { label: CakeSize; base: number; serves: string }[] = [
  { label: "6 inch",  base: 950,  serves: "2–3"   },
  { label: "8 inch",  base: 1350, serves: "4–6"   },
  { label: "10 inch", base: 1850, serves: "8–10"  },
  { label: "12 inch", base: 2450, serves: "12–15" },
  { label: "Tiered",  base: 3800, serves: "20+"   },
];

const FLAVOR_CATS: { id: FlavorCat; label: string; badge: string }[] = [
  { id: "classic",    label: "Classic",          badge: "Everyday favourites — no surcharge"              },
  { id: "signature",  label: "Signature Exotic", badge: "House specials · +₹200–250"                     },
  { id: "cheesecake", label: "Cheesecakes",      badge: "Cream cheese base · +₹300–350"                  },
  { id: "seasonal",   label: "Seasonal Fresh",   badge: "Market-fresh, limited availability · +₹300–350" },
];

const FLAVORS: Flavor[] = [
  { name: "Dutch Chocolate",            category: "classic",    surcharge: 0   },
  { name: "Pineapple",                  category: "classic",    surcharge: 0   },
  { name: "Vanilla Bean",               category: "classic",    surcharge: 0   },
  { name: "Butterscotch",               category: "classic",    surcharge: 0   },
  { name: "Red Velvet",                 category: "classic",    surcharge: 0   },
  { name: "Chocolate Hazelnut Roaster", category: "signature",  surcharge: 250 },
  { name: "Dark Chocolate Truffle",     category: "signature",  surcharge: 200 },
  { name: "Tiramisu",                   category: "signature",  surcharge: 200 },
  { name: "Lotus Biscoff",              category: "signature",  surcharge: 250 },
  { name: "Classic New York",           category: "cheesecake", surcharge: 300 },
  { name: "Wild Berry Swirl",           category: "cheesecake", surcharge: 350 },
  { name: "Salted Caramel",             category: "cheesecake", surcharge: 350 },
  { name: "Oreo Crunch",                category: "cheesecake", surcharge: 300 },
  { name: "Alphonso Mango",             category: "seasonal",   surcharge: 300 },
  { name: "Fresh Strawberry",           category: "seasonal",   surcharge: 350 },
];

const FINISHES: FinishOption[] = [
  {
    id: "standard",
    label: "Standard Cream",
    tagline: "Clean, elegant, and classic.",
    features: [
      "Whipped or butter cream finish",
      "Fresh fruit or basic florals",
      "Smooth or rustic texture",
      "Perfect for everyday celebrations",
    ],
    surcharge: 0,
  },
  {
    id: "semi-fondant",
    label: "Semi Fondant / Printed",
    tagline: "A step up — more detail, more drama.",
    features: [
      "Fondant panels or photo printing",
      "Edible image transfers",
      "Mix of cream and fondant finish",
      "Themed designs and character cakes",
    ],
    surcharge: 500,
  },
  {
    id: "full-custom",
    label: "Full Custom / 3D",
    tagline: "A sculptural centrepiece, built to order.",
    features: [
      "Full fondant cover — any colour",
      "Hand-sculpted 3D toppers & figurines",
      "Multi-element storytelling cakes",
      "Wedding, milestone & exhibition cakes",
    ],
    surcharge: 1200,
  },
];

// ─────────────────────────────────────────────────────────────────
//  STOREFRONT
// ─────────────────────────────────────────────────────────────────
function Storefront() {
  return (
    <div className="bg-cream text-ink overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <Story />
      <Collection />
      <ImmersiveGallery />
      <CommissionCake />
      <Testimonials />
      <Contact />
      <Footer />
      <KitchenToggle />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  NAV
// ─────────────────────────────────────────────────────────────────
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
      <div className="max-w-1600px mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={LOGO_URL} alt="KTP Craft" className="w-10 h-10 rounded-full object-cover ring-1 ring-ink/10" />
          <span className="editorial text-xl tracking-tight hidden sm:block">ktp craft</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-[12px] uppercase tracking-[0.22em] text-ink/70">
          <a href="#story"      className="hover:text-ink transition">Story</a>
          <a href="#collection" className="hover:text-ink transition">Collection</a>
          <a href="#gallery"    className="hover:text-ink transition">Gallery</a>
          <a href="#commission" className="hover:text-ink transition">Custom Cake</a>
          <a href="#contact"    className="hover:text-ink transition">Contact</a>
        </nav>
        <a
          href="#commission"
          className="hidden md:inline-block text-[11px] uppercase tracking-[0.25em] border-b border-ink pb-1 hover:text-gold hover:border-gold transition-colors"
        >
          Order
        </a>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────────
//  HERO
// ─────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-chocolate">
      <div className="absolute inset-0">
        <img src={IMG.chocolateSensation} alt="" className="w-full h-full object-cover ken-burns opacity-90" />
        <div className="absolute inset-0 bg-linear-to-b from-chocolate/40 via-chocolate/20 to-chocolate/70" />
        <div className="absolute inset-0 bg-linear-to-r from-chocolate/60 via-transparent to-transparent" />
      </div>
      <div className="relative z-10 min-h-screen flex flex-col justify-between max-w-1600px mx-auto px-6 md:px-12 pt-32 pb-12">
        <div className="flex items-center justify-between text-cream/70 text-[11px] uppercase tracking-[0.3em] fade-up">
          <span>Est. Mulund · Mumbai</span>
          <span className="hidden md:inline">N 19.17° · E 72.94°</span>
        </div>
        <div className="max-w-5xl">
          <div className="eyebrow text-gold mb-8 fade-up" style={{ animationDelay: "200ms" }}>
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
          <div className="mt-10 grid md:grid-cols-2 gap-8 max-w-3xl fade-up" style={{ animationDelay: "700ms" }}>
            <p className="text-cream/85 text-lg md:text-xl font-light leading-relaxed">
              For moments big, small, and ordinary. Taste comes first — a single, uncompromising line that has guided every batch since day one.
            </p>
            <div className="flex flex-wrap gap-3 items-end">
              <a
                href="#collection"
                className="group inline-flex items-center gap-3 bg-cream text-ink px-7 py-4 text-[11px] uppercase tracking-[0.28em] hover:bg-gold transition-colors duration-500"
              >
                Explore Collection
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#commission"
                className="inline-flex items-center gap-3 border border-cream/40 text-cream px-7 py-4 text-[11px] uppercase tracking-[0.28em] hover:border-gold hover:text-gold transition-colors duration-500"
              >
                Commission a Cake
              </a>
            </div>
          </div>
        </div>
        <div className="flex items-end justify-between text-cream/60 text-[11px] uppercase tracking-[0.3em]">
          <div className="flex items-center gap-3">
            <span className="w-12 h-px bg-cream/40" />
            <span>Scroll</span>
          </div>
          <img src={LOGO_URL} alt="KTP" className="w-16 h-16 rounded-full ring-1 ring-gold/40 hidden md:block" />
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
//  MARQUEE
// ─────────────────────────────────────────────────────────────────
function Marquee() {
  const words = ["Artisan","•","Handmade","•","Small-batch","•","Mulund","•","Mumbai","•","Since Day One","•"];
  const line = [...words, ...words, ...words, ...words];
  return (
    <div className="bg-plum text-cream overflow-hidden py-8 border-y border-cream/10">
      <div className="flex marquee whitespace-nowrap">
        {line.map((w, i) => (
          <span key={i} className="editorial text-4xl md:text-6xl mx-6 italic font-light">{w}</span>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  STORY
// ─────────────────────────────────────────────────────────────────
function Story() {
  return (
    <section id="story" className="relative py-32 md:py-48 bg-cream overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" style={{opacity:0.04}}>
        <span className="editorial text-ink text-[24vw] md:text-[18vw] font-bold leading-none">CRAFT</span>
      </div>
      <div className="relative max-w-1600px mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-10 items-center">
        <Reveal className="md:col-span-6">
          <Parallax speed={0.08}>
            <div className="aspect-4/5 overflow-hidden bg-parchment">
              <img src={IMG.tiramisu} alt="Tiramisu close-up" className="w-full h-full object-cover" />
            </div>
          </Parallax>
        </Reveal>
        <Reveal delay={150} className="md:col-span-6 md:pl-12">
          <div className="eyebrow text-gold mb-6">— The Story</div>
          <h2 className="editorial text-5xl md:text-7xl mb-8 leading-[0.95]">
            A bakery built on <em className="font-light">one</em> uncompromising line.
          </h2>
          <p className="text-ink/75 text-lg leading-relaxed mb-6 max-w-xl">
            KTP Craft began in a Mulund kitchen with a single belief — that taste should come before everything else. No shortcuts. No fillers. Just the slow patience of an artisan kitchen.
          </p>
          <p className="text-ink/60 leading-relaxed mb-10 max-w-xl">
            Today, every cake, chocolate and dessert is still made by hand, in small batches, with ingredients we'd serve at our own table. Bespoke designs for weddings, birthdays, and the small Tuesday evenings that deserve celebrating too.
          </p>
          <div className="grid grid-cols-3 gap-6 border-t border-ink/10 pt-8 max-w-md">
            <Stat n="07"  label="Years of craft"  />
            <Stat n="40+" label="Custom designs"  />
            <Stat n="01"  label="Studio · Mulund" />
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

// ─────────────────────────────────────────────────────────────────
//  COLLECTION
// ─────────────────────────────────────────────────────────────────
function Collection() {
  const products = useStore((s) => s.products);
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered = useMemo(
    () => cat === "All" ? products : products.filter((p) => p.category === cat),
    [products, cat]
  );
  return (
    <section id="collection" className="bg-parchment py-32 md:py-48">
      <div className="max-w-1600px mx-auto px-6 md:px-12">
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
                <div className="aspect-4/5 overflow-hidden bg-cream mb-5 relative">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1400ms ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 eyebrow bg-cream/90 backdrop-blur px-3 py-1.5 text-ink">
                    {p.category}
                  </div>
                  <div className={`absolute top-4 right-4 eyebrow px-3 py-1.5 ${p.inStock ? "bg-ink text-cream" : "bg-gold/90 text-ink"}`}>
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

// ─────────────────────────────────────────────────────────────────
//  IMMERSIVE GALLERY
// ─────────────────────────────────────────────────────────────────
function ImmersiveGallery() {
  const tiles = [
    { src: IMG.koreanBun,        label: "Korean Bun",  sub: "कोरिअन बन",      tall: false },
    { src: IMG.bomboloni,        label: "Bomboloni",   sub: "बंबोलोनी",         tall: true  },
    { src: IMG.macarons,         label: "Macaron",     sub: "मॅकरून",           tall: false },
    { src: IMG.chocolateTexture, label: "Texture",     sub: "Detail · 0.1",    tall: true  },
    { src: IMG.jarDesserts,      label: "Jar Trilogy", sub: "Trio · seasonal", tall: false },
    { src: IMG.mangoCake,        label: "Alphonso",    sub: "Mango · Summer",  tall: true  },
  ];
  return (
    <section id="gallery" className="relative bg-ink text-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-1600px mx-auto px-6 md:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20">
            <div>
              <div className="eyebrow text-gold mb-4">— Immersive</div>
              <h2 className="editorial text-5xl md:text-8xl leading-[0.9] max-w-3xl">
                Editorial,<br />
                <em className="font-light text-parchment">always.</em>
              </h2>
            </div>
            <p className="text-cream/60 max-w-sm leading-relaxed">
              A scrolling field of details — the small things that make the whole. Photographed in studio, untouched.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {tiles.map((t, i) => (
            <Reveal key={i} delay={i * 100} className={t.tall ? "row-span-2" : ""}>
              <div className={`relative overflow-hidden group ${t.tall ? "aspect-3/5" : "aspect-4/5"}`}>
                <img
                  src={t.src}
                  alt={t.label}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1600ms ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />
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
//  COMMISSION A CAKE — unified configurator + form + submit
//  Replaces both <PriceEstimator /> and <CustomCake />
// ─────────────────────────────────────────────────────────────────
function CommissionCake() {
  // ── Configurator state (shared with estimate + order) ──
  const [size,      setSize]      = useState<CakeSize>("6 inch");
  const [flavor,    setFlavor]    = useState<string>("Dutch Chocolate");
  const [finish,    setFinish]    = useState<FinishType>("standard");
  const [activeCat, setActiveCat] = useState<FlavorCat>("classic");

  // ── Contact & detail state ──
  const nameRef = useRef<HTMLInputElement>(null);
const phoneRef = useRef<HTMLInputElement>(null);
  const [customerName,     setCustomerName]     = useState("");
  const [phone,            setPhone]            = useState("");
  const [message,          setMessage]          = useState("");
  const [notes,            setNotes]            = useState("");
  const [pickupDate,       setPickupDate]       = useState("");
  const [pickupTime,       setPickupTime]       = useState("");
  const [inspirationName,  setInspirationName]  = useState("");
  const [inspirationImage, setInspirationImage] = useState("");
  const [previewSrc,       setPreviewSrc]       = useState("");

  // ── UI state ──
  const [errors,    setErrors]    = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Order | null>(null);

  // ── Live price estimate ──
 const selectedFinish = useMemo(() => {
  return FINISHES.find((f) => f.id === finish) || FINISHES[0];
}, [finish]);

// 2. Safe estimate calculation that will never trigger an infinite loop
const estimate = useMemo(() => {
  const sizeObj = SIZES.find((s) => s.label === size) || SIZES[0];
  const base = sizeObj.base;
  const flavorAdd = FLAVORS.find((f) => f.name === flavor)?.surcharge ?? 0;
  const finishAdd = selectedFinish.surcharge || 0;

  const low  = base + flavorAdd + finishAdd;
  const high = Math.round(low * 1.18);
  return { low, high };
}, [size, flavor, selectedFinish]);

  // ── Image upload → base64 ──
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreviewSrc(URL.createObjectURL(file));
    const reader = new FileReader();
    reader.onloadend = () => {
      setInspirationImage(reader.result as string);
      setInspirationName(file.name);
    };
    reader.readAsDataURL(file);
  };

  // ── Validation ──
  const validate = () => {
    const e: Record<string, string> = {};
    if (customerName.trim().length < 2)           e.customerName = "Please enter your name";
    if (!/^[0-9+\s-]{8,15}$/.test(phone.trim())) e.phone        = "Valid phone required";
    if (!pickupDate)                               e.pickupDate   = "Pick a date";
    if (!pickupTime)                               e.pickupTime   = "Pick a time";
    if (message.length > 200)                      e.message      = "Max 200 chars";
    if (notes.length > 500)                        e.notes        = "Max 500 chars";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
const addOrder = useStore((s) => s.addOrder);

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

 // Grab the typed values straight from the input elements
  const currentName = nameRef.current?.value || "";
  const currentPhone = phoneRef.current?.value || "";

  // Clear previous errors
  setErrors({});
  const e_err: Record<string, string> = {};

  // Validate using the fresh values
  if (customerName.trim().length < 2) e_err.customerName = "Please enter your name";
  if (phone.trim().length < 10) e_err.phone = "Please enter a valid phone number";

  if (Object.keys(e_err).length > 0) {
    setErrors(e_err);
    return;
  }

  const order = addOrder({
    customerName,
    phone,
    size,
    flavor: `${flavor} · ${selectedFinish.label}`,
    message,
    notes,
    pickupDate,
    pickupTime,
    inspirationName,
    inspirationImage,
  });

  setSubmitted(order);
    // reset form
    setCustomerName(""); setPhone(""); setMessage(""); setNotes("");
    setPickupDate(""); setPickupTime("");
    setInspirationName(""); setInspirationImage(""); setPreviewSrc("");
  };

  // ── WhatsApp deep-link ──
  const whatsappLink = (o: Order) => {
    const text =
      `*New KTP Craft Commission*%0A%0A` +
      `Order ID: ${o.id}%0A` +
      `Name: ${o.customerName}%0A` +
      `Phone: ${o.phone}%0A` +
      `Size: ${size}%0A` +
      `Flavour: ${flavor}%0A` +
      `Finish: ${selectedFinish.label}%0A` +
      `Estimate: ₹${estimate.low.toLocaleString("en-IN")} – ₹${estimate.high.toLocaleString("en-IN")}%0A` +
      `Cake Message: ${o.message || "—"}%0A` +
      `Design Notes: ${o.notes || "—"}%0A` +
      `Pickup: ${o.pickupDate} at ${o.pickupTime}%0A` +
      (o.inspirationName ? `Inspo file: ${o.inspirationName}%0A` : "") +
      `%0APlease confirm final price and share UPI QR.`;
    return `https://wa.me/919594810887?text=${text}`;
  };

const inputCls = "w-full bg-transparent border border-cream/20 focus:border-gold outline-none px-4 py-3 text-cream placeholder:text-cream/25 transition-colors text-sm";
  const labelCls = "eyebrow text-gold/70 block mb-2 text-[10px]";

  return (
    <section id="commission" className="bg-ink text-cream py-24 md:py-40 relative">

      {/* Watermark */}
      <div className="absolute -left-8 top-16 editorial text-cream/3 text-[18vw] leading-none select-none pointer-events-none hidden md:block">
        commission
      </div>

      <div className="max-w-1400px mx-auto px-6 md:px-12 relative">

        {/* ── Header ── */}
        <Reveal>
          <div className="mb-16">
            <div className="eyebrow text-gold mb-4">— Commission a Cake</div>
            <h2 className="editorial text-4xl md:text-6xl leading-[0.95] max-w-3xl">
              Build it, price it,<br />
              <em className="font-light text-parchment">send it in one go.</em>
            </h2>
            <p className="text-cream/45 mt-5 max-w-xl leading-relaxed">
              Pick your size, flavour and finish — the price updates live. Add your details below and hit submit. Your order lands in our kitchen queue and opens WhatsApp to confirm payment, all at once.
            </p>
          </div>
        </Reveal>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">

            {/* ══ LEFT — Configurator + Details ══════════════════ */}
            <div className="lg:col-span-7 space-y-14">

              {/* 01 SIZE */}
              <div>
                <div className="eyebrow text-gold/80 mb-5">01 — Size</div>
                <div className="grid grid-cols-5 gap-2">
                  {SIZES.map((s) => (
                    <button
                      type="button"
                      key={s.label}
                      onClick={() => setSize(s.label)}
                      className={`py-4 px-1 text-center border transition-all duration-300 ${
                        size === s.label
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-cream/15 text-cream/55 hover:border-cream/35 hover:text-cream"
                      }`}
                    >
                      <div className="text-sm font-medium">{s.label}</div>
                      <div className="text-[9px] uppercase tracking-wider mt-1 opacity-55">{s.serves} pax</div>
                      <div className="text-[9px] uppercase tracking-wider mt-0.5 opacity-45">from ₹{s.base.toLocaleString("en-IN")}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 02 FLAVOUR */}
              <div>
                <div className="eyebrow text-gold/80 mb-5">02 — Flavour</div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {FLAVOR_CATS.map((cat) => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setActiveCat(cat.id)}
                      className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition-all duration-300 ${
                        activeCat === cat.id
                          ? "bg-gold text-ink border-gold"
                          : "border-cream/20 text-cream/55 hover:border-cream/40 hover:text-cream"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <p className="text-cream/35 text-[10px] uppercase tracking-wider mb-4">
                  {FLAVOR_CATS.find((c) => c.id === activeCat)?.badge}
                </p>
                <div className="flex flex-wrap gap-2">
                  {FLAVORS.filter((f) => f.category === activeCat).map((f) => (
                    <button
                      type="button"
                      key={f.name}
                      onClick={() => setFlavor(f.name)}
                      className={`px-4 py-2.5 text-sm border transition-all duration-300 ${
                        flavor === f.name
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-cream/15 text-cream/55 hover:border-cream/35 hover:text-cream"
                      }`}
                    >
                      {f.name}
                      {f.surcharge > 0 && (
                        <span className="ml-2 text-[10px] opacity-50">+₹{f.surcharge}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* 03 FINISH */}
              <div>
                <div className="eyebrow text-gold/80 mb-5">03 — Finish & Type</div>
                <div className="grid md:grid-cols-3 gap-3">
                  {FINISHES.map((f) => (
                    <button
                      type="button"
                      key={f.id}
                      onClick={() => setFinish(f.id)}
                      className={`text-left p-5 border transition-all duration-300 ${
                        finish === f.id
                          ? "border-gold bg-gold/10"
                          : "border-cream/15 hover:border-cream/30"
                      }`}
                    >
                      <div className={`text-sm font-medium mb-1 ${finish === f.id ? "text-gold" : "text-cream"}`}>
                        {f.label}
                      </div>
                      <div className="text-cream/45 text-xs italic mb-3">{f.tagline}</div>
                      <ul className="space-y-1.5">
                        {f.features.map((feat) => (
                          <li key={feat} className="text-cream/50 text-xs flex gap-2">
                            <span className="text-gold/50 mt-0.5 shrink-0">—</span>
                            {feat}
                          </li>
                        ))}
                      </ul>
                      {f.surcharge > 0 && (
                        <div className="mt-4 text-[10px] uppercase tracking-wider text-gold/60">
                          +₹{f.surcharge.toLocaleString("en-IN")}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* 04 YOUR DETAILS */}
              
                <div className="eyebrow text-gold/80 mb-6">04 — Your Details</div>
                <div className="space-y-6">

                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Name field */}
                    <div>
                      <label className={labelCls}>Name</label>
                      
                      <input
                     type="text"
                     id="customerName"
                     name="customerName"
                     ref={nameRef}
                     value={customerName}
                     onChange={(e) => setCustomerName(e.target.value)}
                     placeholder="Your full name"
                     autoComplete="name"
                     className="w-full bg-transparent border border-cream/20 focus:border-gold outline-none px-4 py-3 text-cream placeholder:text-cream/25 transition-colors text-sm"
                     required
                     />
                      {errors.customerName && <p className="text-amber text-xs mt-1">{errors.customerName}</p>}
                    </div>
                    {/* Phone field */}
                    <div>
                      <label className={labelCls}>Phone</label>
                      <input
                    type="tel"
                    id="phone"
                    name="phone"
                    ref={phoneRef}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                     placeholder="10-digit mobile number"
                     autoComplete="tel"
                     className="w-full bg-transparent border border-cream/20 focus:border-gold outline-none px-4 py-3 text-cream placeholder:text-cream/25 transition-colors text-sm"
                    required
                    />
                      {errors.phone && <p className="text-amber text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Cake Message (optional)</label>
                    <input
                      id="message"
                      name="message"
                      autoComplete="off"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      maxLength={200}
                      placeholder="e.g. Happy Birthday Anya"
                      className={inputCls}
                    />
                    {errors.message && <p className="text-amber text-xs mt-1">{errors.message}</p>}
                  </div>

                  <div>
                    <label className={labelCls}>Design Notes (optional)</label>
                    <textarea
                      id="notes"
                      name="notes"
                      autoComplete="off"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      maxLength={500}
                      rows={3}
                      placeholder="Colours, theme, references, allergies…"
                      className={inputCls}
                    />
                    {errors.notes && <p className="text-amber text-xs mt-1">{errors.notes}</p>}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className={labelCls}>Pickup Date</label>
                      <input
                        type="date"
                        id="pickupDate"
                        name="pickupDate"
                        placeholder="YYYY-MM-DD"
                        autoComplete="off"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className={inputCls}
                      />
                      {errors.pickupDate && <p className="text-amber text-xs mt-1">{errors.pickupDate}</p>}
                    </div>
                    <div>
                      <label className={labelCls}>Pickup Time</label>
                      <input
                        type="time"
                        id="pickupTime"
                        name="pickupTime"
                        placeholder="HH:MM"
                        autoComplete="off"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className={inputCls}
                      />
                      {errors.pickupTime && <p className="text-amber text-xs mt-1">{errors.pickupTime}</p>}
                    </div>
                  </div>

                  {/* Inspiration upload */}
                  <div>
                    <label className={labelCls}>Inspiration Image (optional)</label>
                    <label
                      htmlFor="inspo-upload"
                      className={`flex flex-col items-center justify-center gap-3 cursor-pointer border border-dashed transition-colors duration-300 p-6 text-center ${
                        previewSrc
                          ? "border-gold/50"
                          : "border-cream/20 hover:border-gold/40"
                      }`}
                    >
                      {previewSrc ? (
                        <div className="flex flex-col items-center gap-3 w-full">
                          <img
                            src={previewSrc}
                            alt="Inspiration preview"
                            className="w-36 h-36 object-cover border border-cream/15"
                          />
                          <span className="text-cream/40 text-xs truncate max-w-full px-4">{inspirationName}</span>
                          <span className="eyebrow text-gold/60 text-[10px]">Click to change</span>
                        </div>
                      ) : (
                        <>
                          <span className="text-2xl" aria-hidden="true">📷</span>
                          <p className="text-cream/50 text-xs">Drop your inspiration image here</p>
                          <span className="eyebrow border border-cream/20 px-4 py-2 text-[10px] hover:border-gold/60 hover:text-gold transition-colors">
                            Browse files
                          </span>
                        </>
                      )}
                    </label>
                    <input id="inspo-upload" type="file" accept="image/*" onChange={handleFile} className="sr-only" />
                  </div>

                </div>
              
            </div>

            {/* ══ RIGHT — Sticky estimate + submit ═══════════════ */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-4">

                {/* Live estimate card */}
                <div className="border border-cream/15 p-8 bg-chocolate/50">
                  <div className="eyebrow text-gold mb-6">— Your Estimate</div>

                  <div className="space-y-3 mb-8">
                    <EstRow label="Size"    value={size} />
                    <EstRow label="Flavour" value={flavor} />
                    <EstRow label="Finish"  value={selectedFinish.label} />
                  </div>

                  <div className="border-t border-cream/10 pt-7 mb-8">
                    <div className="text-cream/35 text-[10px] uppercase tracking-wider mb-3">
                      Estimated Range
                    </div>
                    <div className="editorial text-5xl text-cream tabular-nums">
                      ₹{estimate.low.toLocaleString("en-IN")}
                    </div>
                    <div className="text-cream/45 text-sm mt-1">
                      to ₹{estimate.high.toLocaleString("en-IN")}
                    </div>
                    <p className="text-cream/25 text-xs mt-4 leading-relaxed">
                      Indicative only. Includes base sponge, filling & chosen finish. Final price confirmed over WhatsApp. Delivery not included.
                    </p>
                  </div>

                  {/* THE ONE BUTTON */}
                  <button
                    type="submit"
                    className="group w-full bg-gold text-ink px-6 py-4 text-[11px] uppercase tracking-[0.28em] hover:bg-cream transition-colors duration-500 flex items-center justify-center gap-3"
                  >
                    Submit & Open WhatsApp
                    <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </button>

                  <p className="text-cream/25 text-[10px] text-center mt-4 leading-relaxed">
                    Order goes live in our kitchen queue. WhatsApp opens to confirm final price + UPI payment.
                  </p>
                </div>

                {/* Info panel */}
                <div className="border border-cream/10 p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="eyebrow text-cream/35 text-[10px]">Lead time</span>
                    <span className="text-cream/65 text-sm">48 — 72 hrs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="eyebrow text-cream/35 text-[10px]">Pickup</span>
                    <span className="text-cream/65 text-sm">Mulund Studio</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="eyebrow text-cream/35 text-[10px]">WhatsApp</span>
                    <span className="text-cream/65 text-sm">+91 95948 10887</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </form>
      </div>

      {/* ── Confirmation modal ── */}
      {submitted && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSubmitted(null)}
        >
          <div
            className="bg-parchment text-ink max-w-lg w-full p-10 md:p-14 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="eyebrow text-gold mb-6">— Commission Received</div>
            <h3 className="editorial text-4xl md:text-5xl mb-3">
              Thank you, {submitted.customerName.split(" ")[0]}.
            </h3>
            <p className="text-ink/60 text-sm mb-2">Your order is live in our kitchen queue.</p>
            <p className="text-ink/40 text-xs mb-8">
              Ref <span className="font-mono text-ink/70">#{submitted.id}</span> · {submitted.pickupDate} at {submitted.pickupTime}
            </p>

            {/* Order summary */}
            <div className="bg-ink/5 p-5 mb-8 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-ink/45">Size</span><span>{size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/45">Flavour</span><span>{flavor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/45">Finish</span><span>{selectedFinish.label}</span>
              </div>
              <div className="flex justify-between border-t border-ink/10 pt-2 mt-2">
                <span className="text-ink/45">Estimate</span>
                <span className="font-medium">₹{estimate.low.toLocaleString("en-IN")} – ₹{estimate.high.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink(submitted)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-ink text-cream px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-center hover:bg-plum transition"
              >
                Open WhatsApp →
              </a>
              <button
                onClick={() => setSubmitted(null)}
                className="flex-1 border border-ink/25 px-6 py-4 text-[11px] uppercase tracking-[0.25em] hover:border-ink transition"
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

// ─────────────────────────────────────────────────────────────────
//  SHARED HELPERS
// ─────────────────────────────────────────────────────────────────
function EstRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline gap-4 border-b border-cream/10 pb-2">
      <span className="text-cream/40 eyebrow text-[10px]">{label}</span>
      <span className="text-cream/80 text-sm text-right">{value}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  TESTIMONIALS
// ─────────────────────────────────────────────────────────────────
function Testimonials() {
  const items = [
    { quote: "A cake that genuinely tasted as good as it looked. Rare.",                   author: "Aanya R.",     role: "Wedding · 2025" },
    { quote: "The chocolate sensation ruined every other chocolate cake for me.",           author: "Vikram S.",    role: "Birthday"       },
    { quote: "They listened, sketched, then delivered something better than I'd imagined.", author: "Maya & Arjun", role: "Anniversary"    },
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
          <div className="relative min-h-280px md:min-h-220px">
            {items.map((t, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${idx === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                <blockquote className="editorial text-3xl md:text-5xl lg:text-6xl italic font-light leading-[1.15] text-ink">
                  "{t.quote}"
                </blockquote>
                <div className="mt-10 eyebrow text-ink/60">
                  {t.author} <span className="text-ink/30">/</span> {t.role}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 justify-center mt-12">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-px transition-all duration-500 ${idx === i ? "w-16 bg-ink" : "w-8 bg-ink/20"}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
//  CONTACT
// ─────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="bg-chocolate text-cream py-32 md:py-48 relative">
      <div className="max-w-1600px mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-7">
          <div className="eyebrow text-gold mb-6">— Visit</div>
          <h2 className="editorial text-5xl md:text-8xl leading-[0.92] mb-10">
            Mulund.<br />
            <em className="font-light text-parchment">Mumbai.</em>
          </h2>
          <div className="aspect-video overflow-hidden border border-cream/10">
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
          <Info label="Phone"  value="+91 95948 10887" />
          <Info label="Hours"  value={<>Tue — Sun<br />10:00 — 20:00</>} />
          <div className="pt-4 flex flex-col gap-3">
            <a href="https://wa.me/919594810887" target="_blank" rel="noopener noreferrer"
              className="bg-gold text-ink px-7 py-4 text-[11px] uppercase tracking-[0.28em] text-center hover:bg-cream transition">
              WhatsApp Us
            </a>
            <a href="https://instagram.com/ktpcraft" target="_blank" rel="noopener noreferrer"
              className="border border-cream/30 px-7 py-4 text-[11px] uppercase tracking-[0.28em] text-center hover:border-gold hover:text-gold transition">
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

// ─────────────────────────────────────────────────────────────────
//  FOOTER
// ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-ink text-cream/60 py-14 px-6 md:px-12">
      <div className="max-w-1600px mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] uppercase tracking-[0.25em]">
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} alt="KTP Craft" className="w-8 h-8 rounded-full" />
          <span>ktp craft</span>
        </div>
        <div>© {new Date().getFullYear()} — All rights reserved</div>
        <div>Crafted in Mulund, Mumbai</div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────
//  KITCHEN TOGGLE
// ─────────────────────────────────────────────────────────────────
function KitchenToggle() {
  return (
    <Link
      to="/kitchen"
      className="fixed bottom-6 right-6 z-50 group bg-ink text-cream px-5 py-3 text-[10px] uppercase tracking-[0.28em] flex items-center gap-3 hover:bg-gold hover:text-ink transition-colors duration-500 shadow-2xl"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-gold group-hover:bg-ink animate-pulse" aria-hidden="true" />
      Kitchen Dashboard
    </Link>
  );
}