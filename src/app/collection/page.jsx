"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiHeart,
  FiShoppingBag,
  FiInstagram,
  FiPackage,
  FiGift,
  FiClock,
  FiImage,
  FiUsers,
  FiTruck,
  FiCheckCircle,
  FiEdit,
  FiStar,
  FiGrid,
  FiChevronLeft,
  FiChevronRight,
  FiChevronDown,
} from "react-icons/fi";
import Navbar from "@/components/layout/Navbar/navbar";
import Footer from "@/components/layout/Footer/footer";

// ─── DATA ────────────────────────────────────────────────────────────────────

const stats = [
  { value: "250+", label: "Artworks" },
  { value: "30+", label: "Artists" },
  { value: "10+", label: "Collections" },
  { value: "1000+", label: "Happy Clients" },
];

const categories = [
  { id: 1, title: "Resin Frames", designs: 42, icon: FiImage, image: "/images/collection/frames.png" },
  { id: 2, title: "Islamic Frames", designs: 35, icon: FiStar, image: "/images/collection/islamic-frame.png" },
  { id: 3, title: "Resin Clocks", designs: 28, icon: FiClock, image: "/images/collection/clocks.png" },
  { id: 4, title: "Wedding Cards", designs: 18, icon: FiGift, image: "/images/collection/weddin-cards.png" },
  { id: 5, title: "Wall Art", designs: 32, icon: FiGrid, image: "/images/collection/wall-art.png" },
  { id: 6, title: "Car Frames", designs: 15, icon: FiPackage, image: "/images/collection/car-frames.png" },
  { id: 7, title: "Corporate Gifts", designs: 22, icon: FiUsers, image: "/images/collection/nikkah-frames.png" },
  { id: 8, title: "Bulk Orders", designs: null, icon: FiTruck, image: "/images/collection/bulk-order.png" },
];

const products = [
  { id: 1, name: "Ayatul Kursi Frame", category: "Resin Frame", price: 3499, badge: "Bestseller", gradient: "from-[#071C36] via-[#0d2a50] to-[#1a3a60]", accent: "#C9A46A" },
  { id: 2, name: "Bismillah Calligraphy", category: "Resin Frame", price: 3299, badge: "New", gradient: "from-[#1a2a1a] via-[#2a3a2a] to-[#1a2a1a]", accent: "#C9A46A" },
  { id: 3, name: "Surah Ikhlas Frame", category: "Resin Frame", price: 2999, badge: null, gradient: "from-[#2a1a0a] via-[#3a2a1a] to-[#2a1a0a]", accent: "#D4AC78" },
  { id: 4, name: "Royal Blue Clock", category: "Resin Clock", price: 4499, badge: "Featured", gradient: "from-[#071C36] via-[#0d2a50] to-[#0a1a30]", accent: "#C9A46A" },
  { id: 5, name: "Golden Geode Frame", category: "Resin Frame", price: 3789, badge: null, gradient: "from-[#3a2a0a] via-[#4a3a1a] to-[#3a2a0a]", accent: "#D4AC78" },
  { id: 6, name: "Nikah Mubarak Card", category: "Wedding Card", price: 1299, badge: "Popular", gradient: "from-[#2a1a2a] via-[#3a2a3a] to-[#2a1a2a]", accent: "#C9A46A" },
  { id: 7, name: "Marble Wall Art", category: "Wall Art", price: 5499, badge: null, gradient: "from-[#1a1a2a] via-[#2a2a3a] to-[#1a1a2a]", accent: "#C9A46A" },
  { id: 8, name: "Personalised Car Frame", category: "Car Frame", price: 1899, badge: "New", gradient: "from-[#0a1a0a] via-[#1a2a1a] to-[#0a1a0a]", accent: "#D4AC78" },
];

const processSteps = [
  { icon: FiEdit, title: "Share Your Idea", desc: "Select from our collection or share your custom idea." },
  { icon: FiCheckCircle, title: "Design Approval", desc: "We create a digital preview for your approval." },
  { icon: FiHeart, title: "Handcrafted", desc: "Our artisans handcraft your piece with precision." },
  { icon: FiStar, title: "Finishing Touch", desc: "Every piece is polished, detailed & quality checked." },
  { icon: FiTruck, title: "Safe Delivery", desc: "Carefully packed and delivered to your doorstep." },
];

const instaImages = [
  { id: 1, gradient: "from-[#071C36] via-[#0d2a50] to-[#1a3a60]", label: "Ayatul Kursi" },
  { id: 2, gradient: "from-[#2a1a0a] via-[#3a2a1a] to-[#4a3a2a]", label: "Bismillah Art" },
  { id: 3, gradient: "from-[#1a2a1a] via-[#2a3a2a] to-[#1a3a1a]", label: "Geode Frame" },
  { id: 4, gradient: "from-[#071C36] via-[#0a2040] to-[#071C36]", label: "Royal Clock" },
  { id: 5, gradient: "from-[#3a2a0a] via-[#4a3a1a] to-[#3a2a0a]", label: "Gold Geode" },
  { id: 6, gradient: "from-[#2a1a2a] via-[#3a2a3a] to-[#2a1a2a]", label: "Nikah Frame" },
  { id: 7, gradient: "from-[#1a1a2a] via-[#2a2a3a] to-[#1a1a2a]", label: "Marble Art" },
  { id: 8, gradient: "from-[#0a1a0a] via-[#1a2a1a] to-[#0a1a0a]", label: "Car Frame" },
];

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── SHARED HELPERS ───────────────────────────────────────────────────────────

function SectionReveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      custom={delay}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ResinArt({ gradient, accent = "#C9A46A", size = "100%", shape = "square", className = "" }) {
  const id = `rg-${Math.random().toString(36).slice(2, 7)}`;
  return (
    <svg viewBox="0 0 300 300" width={size} height={size} className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="50%" stopColor="#071C36" stopOpacity="0.95" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.2" />
        </linearGradient>
        <filter id={`glow-${id}`}>
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id={`spot-${id}`} cx="40%" cy="35%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>
      {shape === "circle" ? (
        <circle cx="150" cy="150" r="150" fill={`url(#${id})`} />
      ) : (
        <rect width="300" height="300" rx="16" fill={`url(#${id})`} />
      )}
      <circle cx="150" cy="150" r="150" fill={`url(#spot-${id})`} opacity="0.5" />
      <path d="M0,100 Q80,75 150,105 Q220,135 300,90" stroke="rgba(255,255,255,0.09)" strokeWidth="28" fill="none" />
      <path d="M0,190 Q100,165 180,200 Q250,225 300,175" stroke="rgba(255,255,255,0.06)" strokeWidth="38" fill="none" />
      <path d="M20,230 Q110,205 190,225 Q255,240 290,210" stroke={accent} strokeWidth="2.5" fill="none" filter={`url(#glow-${id})`} opacity="0.85" />
      <path d="M10,260 Q95,238 175,255 Q248,270 295,240" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.55" />
      <path d="M60,40 Q140,65 160,110 Q180,145 220,120" stroke={accent} strokeWidth="1.8" fill="none" opacity="0.65" />
      <g transform="translate(150,148)" filter={`url(#glow-${id})`}>
        <ellipse cx="0" cy="-18" rx="62" ry="44" fill="none" stroke={accent} strokeWidth="2.2" opacity="0.9" />
        <path d="M-42,8 Q-15,26 0,18 Q15,10 42,14" stroke={accent} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M-26,-38 Q0,-56 26,-38" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M-18,-12 Q0,-22 18,-12 Q26,-3 18,6 Q0,14 -18,6 Z" fill={accent} opacity="0.4" />
        <circle cx="-4" cy="-52" r="4.5" fill={accent} opacity="0.9" />
        <circle cx="4" cy="-62" r="3" fill={accent} opacity="0.7" />
        <path d="M-52,32 Q-24,42 0,37 Q24,32 52,42" stroke={accent} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
      {[55, 95, 135, 185, 230, 265, 45, 155, 200, 240, 75, 170].map((x, i) => (
        <circle key={i} cx={x} cy={22 + ((i * 24) % 256)} r={0.9 + (i % 4) * 0.55} fill={accent} opacity={0.35 + (i % 5) * 0.1} />
      ))}
    </svg>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────

function ProductCard({ product, index }) {
  const [wished, setWished] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      custom={index % 4}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(6,26,58,0.06)] hover:shadow-[0_16px_50px_rgba(6,26,58,0.13)] transition-all duration-400 hover:-translate-y-1.5"
    >
      <div className="relative overflow-hidden bg-[#F8F1E7] aspect-square">
        <ResinArt
          gradient={product.gradient}
          accent={product.accent}
          size="100%"
          className="w-full h-full group-hover:scale-105 transition-transform duration-600"
        />
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#061A3A] text-white text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full">
            {product.badge}
          </div>
        )}
        <button
          onClick={() => setWished((w) => !w)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm hover:scale-110 transition-transform duration-200"
        >
          <FiHeart size={14} className={wished ? "fill-red-500 text-red-500" : "text-[#64748B]"} />
        </button>
      </div>
      <div className="p-4">
        <div className="text-[10px] font-medium text-[#C9A46A] uppercase tracking-widest mb-1">
          {product.category}
        </div>
        <h3 className="font-['Playfair_Display'] text-[#1E293B] text-[15px] font-semibold mb-2 leading-snug truncate">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <span className="font-['Playfair_Display'] text-[#061A3A] font-bold text-base sm:text-lg">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <button className="flex items-center gap-1.5 bg-[#F8F1E7] border border-[#EFE4D4] text-[#061A3A] text-[11px] font-semibold px-3 py-1.5 rounded-full hover:bg-[#061A3A] hover:text-white transition-all duration-250">
            <FiShoppingBag size={12} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── MAIN PAGE EXPORT ─────────────────────────────────────────────────────────

export default function CollectionsPage() {
  const [filter, setFilter] = useState("All Categories");
  const [sort, setSort] = useState("Newest");
  const filterOptions = ["All Categories", "Resin Frame", "Resin Clock", "Wedding Card", "Wall Art", "Car Frame"];
  const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Popular"];
  const filtered = filter === "All Categories" ? products : products.filter((p) => p.category === filter);

  // Instagram scroll state
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
  };
  const scrollInsta = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  // Refs for section animations
  const categoriesRef = useRef(null);
  const categoriesInView = useInView(categoriesRef, { once: true, margin: "-60px" });
  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, margin: "-60px" });

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-[70vh] md:min-h-[85vh] flex items-center overflow-hidden bg-cover bg-center bg-no-repeat mt-16 md:mt-0"
        style={{ backgroundImage: "url('/collection_hero.png')" }}
      >
        <div className="absolute inset-0 bg-white/20 sm:bg-white/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,164,106,0.15),transparent_40%)]" />
        <div className="absolute inset-y-0 left-0 w-full md:w-[60%] lg:w-[55%] bg-white/30 sm:bg-white/10 backdrop-blur-[2px] sm:backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-16 py-16 md:py-20 pt-24 md:pt-32">
          <div className="max-w-xl text-center md:text-left mx-auto md:mx-0">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
              className="flex justify-center md:justify-start items-center gap-2 text-[10px] md:text-[11px] font-medium tracking-[0.18em] uppercase text-[#64748B] mb-4 md:mb-8">
              <span>Home</span><span className="text-[#C9A46A]">•</span><span className="text-[#C9A46A]">Collections</span>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}
              className="text-[10px] md:text-[11px] font-semibold tracking-[0.25em] uppercase text-[#C9A46A] mb-3">
              Crafted With Purpose
            </motion.p>

            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}
              className="font-['Playfair_Display'] text-[40px] sm:text-[54px] md:text-6xl xl:text-7xl leading-[1.05] sm:leading-[0.95] text-[#061A3A] mb-3 sm:mb-2">
              Our<br className="hidden sm:block" /> Collections
            </motion.h1>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}
              className="font-['Playfair_Display'] italic text-[22px] sm:text-[28px] md:text-4xl text-[#C9A46A] mb-5">
              Curated for Eternity
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="text-[14px] sm:text-[15px] md:text-lg leading-relaxed text-[#475569] md:max-w-md mb-8 mx-auto md:mx-0">
              Discover handcrafted resin art pieces where faith, elegance, and craftsmanship come together in every single detail.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 sm:gap-x-6 mb-10">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <div className="font-['Playfair_Display'] text-2xl sm:text-[24px] md:text-3xl font-bold text-[#061A3A]">{value}</div>
                  <div className="text-[10px] sm:text-[11px] text-[#64748B] mt-1">{label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
              <a href="#products" className="group flex items-center justify-center gap-2 bg-[#061A3A] text-white px-6 py-3.5 sm:py-4 rounded-full font-medium hover:bg-[#081D44] transition-all duration-300 w-full sm:w-auto text-[13px] sm:text-[14px]">
                Browse Collections
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#custom" className="border border-[#C9A46A] text-[#061A3A] px-6 py-3.5 sm:py-4 rounded-full font-medium text-center hover:bg-[#C9A46A] hover:text-white transition-all duration-300 w-full sm:w-auto text-[13px] sm:text-[14px]">
                Custom Order
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ─────────────────────────────────────────────────────── */}
      <section ref={categoriesRef} className="py-12 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          {/* Mobile Slider */}
          <div className="md:hidden">
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar">
              {categories.map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <motion.a key={cat.id} href="#products" custom={i} variants={fadeUp} initial="hidden" animate={categoriesInView ? "show" : "hidden"}
                    className="min-w-[140px] bg-white rounded-2xl overflow-hidden border border-[#EFE4D4] shadow-sm snap-start flex-shrink-0">
                    <div className="relative h-[120px] w-full">
                      <Image src={cat.image} alt={cat.title} fill className="object-cover" />
                    </div>
                    <div className="p-3 text-center">
                      <div className="w-8 h-8 rounded-full bg-[#F8F1E7] border border-[#E8D8C0] flex items-center justify-center mx-auto mb-2">
                        <Icon size={14} className="text-[#C9A46A]" />
                      </div>
                      <h3 className="text-[13px] font-semibold text-[#1E293B]">{cat.title}</h3>
                      <p className="text-[11px] text-[#64748B] mt-1">{cat.designs ? `${cat.designs} Designs` : "Custom"}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.a key={cat.id} href="#products" custom={i} variants={fadeUp} initial="hidden" animate={categoriesInView ? "show" : "hidden"} whileHover={{ y: -6 }}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#EFE4D4] shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="relative aspect-square">
                    <Image src={cat.image} alt={cat.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3 text-center">
                    <div className="w-8 h-8 rounded-full bg-[#F8F1E7] border border-[#E8D8C0] flex items-center justify-center mx-auto mb-2">
                      <Icon size={14} className="text-[#C9A46A]" />
                    </div>
                    <h3 className="text-[13px] font-semibold text-[#1E293B]">{cat.title}</h3>
                    <p className="text-[11px] text-[#64748B] mt-1">{cat.designs ? `${cat.designs} Designs` : "Custom"}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED COLLECTION ────────────────────────────────────────────── */}
      <section className="py-6 px-4 sm:px-6 lg:px-16 max-w-7xl mx-auto">
        <SectionReveal>
          <div className="relative overflow-hidden rounded-3xl min-h-[380px] md:min-h-[420px]"
            style={{ backgroundImage: "url('/collection_sec1.png')", backgroundSize: "cover", backgroundPosition: "center" }}>
            <div className="absolute inset-0 bg-black/30 md:bg-black/10" />
            <div className="relative z-10 flex items-center h-full min-h-[380px] md:min-h-[420px] px-6 sm:px-8 md:px-14 lg:px-20 py-12">
              <div className="max-w-lg text-center md:text-left mx-auto md:mx-0">
                <div className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#C9A46A] mb-4 drop-shadow-md">
                  Featured Collection
                </div>
                <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-5 drop-shadow-lg">
                  The Royal<br className="hidden sm:block" /> Collection
                </h2>
                <div className="h-px w-14 bg-gradient-to-r from-[#C9A46A] to-transparent mb-6 mx-auto md:mx-0" />
                <p className="text-white/90 md:text-white/75 text-sm md:text-base leading-relaxed mb-8 max-w-md mx-auto md:mx-0 drop-shadow-md">
                  Experience handcrafted resin masterpieces infused with elegance and spirituality. Each piece tells a story of devotion and artistry.
                </p>
                <motion.a href="#products" whileHover={{ x: 4 }}
                  className="inline-flex items-center gap-2 bg-[#C9A46A] text-white text-[12px] sm:text-[13px] font-semibold tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-full hover:bg-[#b8934f] transition-all duration-300">
                  Explore Collection
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                </motion.a>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ── PRODUCT GRID ───────────────────────────────────────────────────── */}
      <section id="products" className="py-16 md:py-20 bg-[#F8F1E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <SectionReveal className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#061A3A] font-semibold text-center md:text-left w-full md:w-auto">
              All Artworks
            </h2>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative w-full sm:w-auto">
                <select value={filter} onChange={(e) => setFilter(e.target.value)}
                  className="appearance-none bg-white border border-[#EFE4D4] text-[#1E293B] text-[13px] font-medium px-4 pr-10 py-3 sm:py-2.5 rounded-xl sm:rounded-full w-full cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#C9A46A]">
                  {filterOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
                <FiChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
              </div>
              <div className="relative w-full sm:w-auto">
                <select value={sort} onChange={(e) => setSort(e.target.value)}
                  className="appearance-none bg-white border border-[#EFE4D4] text-[#1E293B] text-[13px] font-medium px-4 pr-10 py-3 sm:py-2.5 rounded-xl sm:rounded-full w-full cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#C9A46A]">
                  {sortOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
                <FiChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
              </div>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>

          <SectionReveal className="text-center mt-12">
            <button className="group inline-flex items-center justify-center w-full sm:w-auto gap-2 bg-[#061A3A] text-white text-[13px] font-semibold tracking-wider uppercase px-8 py-4 sm:py-3.5 rounded-full hover:bg-[#081D44] transition-all duration-300 shadow-md">
              View More Artworks
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </SectionReveal>
        </div>
      </section>

      {/* ── CUSTOM ORDER CTA ───────────────────────────────────────────────── */}
      <section id="custom" className="px-4 sm:px-6 lg:px-16 pb-12 max-w-7xl mx-auto">
        <SectionReveal>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#061A3A] via-[#081D44] to-[#0a2050] min-h-[130px]">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse 60% 90% at 90% 50%, #C9A46A33 0%, transparent 60%)" }} />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 p-8 md:p-10 lg:p-12 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
                <div className="w-14 h-14 rounded-full bg-white/10 border border-[#C9A46A]/30 flex items-center justify-center flex-shrink-0">
                  <FiEdit size={24} className="text-[#C9A46A]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-white text-2xl lg:text-3xl font-semibold mb-3">
                    Can't Find Your Perfect Piece?
                  </h3>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-md mx-auto md:mx-0">
                    We create custom resin artworks tailored to your vision. Let's bring your idea to life.
                  </p>
                </div>
              </div>

              <motion.a href="https://wa.me/923001234567" target="_blank" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="w-full md:w-auto flex justify-center items-center gap-2 bg-[#C9A46A] text-white text-[13px] sm:text-[14px] font-semibold tracking-wider uppercase px-8 py-4 rounded-full transition-all duration-300 shadow-[0_6px_24px_rgba(201,164,106,0.3)]">
                Start Custom Order
                <FiArrowRight />
              </motion.a>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ── CREATION PROCESS ───────────────────────────────────────────────── */}
      <section ref={processRef} className="py-16 md:py-20 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-12 md:mb-14">
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate={processInView ? "show" : "hidden"}
              className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C9A46A] mb-3">
              How We Create
            </motion.div>
            <motion.h2 custom={0.5} variants={fadeUp} initial="hidden" animate={processInView ? "show" : "hidden"}
              className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl text-[#061A3A]">
              Our Creation Process
            </motion.h2>
          </div>

          {/* Desktop horizontal timeline */}
          <div className="hidden md:block relative">
            <motion.div initial={{ scaleX: 0 }} animate={processInView ? { scaleX: 1 } : {}} transition={{ duration: 1.4, delay: 0.4 }}
              className="absolute top-[52px] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#C9A46A] to-transparent origin-left" />
            <div className="grid grid-cols-5 gap-4">
              {processSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div key={i} custom={i * 0.15} variants={fadeUp} initial="hidden" animate={processInView ? "show" : "hidden"} whileHover={{ y: -6 }}
                    className="flex flex-col items-center text-center group">
                    <div className="relative mb-6 z-10">
                      <div className="w-[104px] h-[104px] rounded-full bg-white border-2 border-[#EFE4D4] flex items-center justify-center shadow-sm group-hover:border-[#C9A46A] transition-all duration-350">
                        <Icon size={28} className="text-[#C9A46A]" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#C9A46A] flex items-center justify-center text-white text-[10px] font-bold">
                        0{i + 1}
                      </div>
                    </div>
                    <h3 className="font-['Playfair_Display'] text-[#061A3A] text-base font-semibold mb-2">{step.title}</h3>
                    <p className="text-[#64748B] text-[12px] leading-relaxed">{step.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="md:hidden space-y-2">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={i} custom={i * 0.1} variants={fadeUp} initial="hidden" animate={processInView ? "show" : "hidden"}
                  className="flex gap-5 relative pb-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-[#EFE4D4] flex items-center justify-center shadow-sm z-10">
                      <Icon size={18} className="text-[#C9A46A]" />
                    </div>
                    {i < processSteps.length - 1 && <div className="w-px flex-1 bg-gradient-to-b from-[#C9A46A]/50 to-transparent mt-2 min-h-[40px]" />}
                  </div>
                  <div className="pt-1 pb-4">
                    <div className="text-[10px] font-bold text-[#C9A46A] mb-1">STEP 0{i + 1}</div>
                    <h3 className="font-['Playfair_Display'] text-[#061A3A] text-[16px] font-semibold mb-1.5">{step.title}</h3>
                    <p className="text-[#64748B] text-[13px] leading-relaxed pr-2">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM GALLERY ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-[#F8F1E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <SectionReveal className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-10">
            <div className="flex items-center gap-3">
              <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#061A3A] font-semibold">
                From Our Instagram
              </h2>
              <FiInstagram size={22} className="text-[#C9A46A]" />
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <span className="font-medium text-[#C9A46A] text-sm">@urbangallery</span>
              <div className="flex gap-2">
                <button onClick={() => scrollInsta(-1)} disabled={!canScrollLeft} className="w-9 h-9 rounded-full border border-[#EFE4D4] bg-white flex items-center justify-center text-[#64748B] disabled:opacity-30">
                  <FiChevronLeft size={16} />
                </button>
                <button onClick={() => scrollInsta(1)} disabled={!canScrollRight} className="w-9 h-9 rounded-full border border-[#EFE4D4] bg-white flex items-center justify-center text-[#64748B] disabled:opacity-30">
                  <FiChevronRight size={16} />
                </button>
              </div>
            </div>
          </SectionReveal>

          <div ref={scrollRef} onScroll={checkScroll} className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar scroll-smooth">
            {instaImages.map((img, i) => (
              <motion.div key={img.id} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.05 }}
                className="relative flex-shrink-0 w-48 h-48 sm:w-52 sm:h-52 rounded-2xl overflow-hidden snap-start cursor-pointer group">
                <ResinArt gradient={img.gradient} accent="#C9A46A" size="100%" className="w-full h-full" />
                <div className="absolute inset-0 bg-[#061A3A]/0 group-hover:bg-[#061A3A]/65 transition-all duration-300 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <FiInstagram size={22} className="text-white" />
                  <span className="text-white text-[12px] font-semibold">{img.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Utility class for hiding scrollbars but allowing scroll */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}