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
  FiSearch,
  FiChevronDown,
  FiMapPin,
  FiMail,
  FiPhone,
  FiYoutube,
  FiFacebook,
} from "react-icons/fi";
import { FaPinterest } from "react-icons/fa";
import Navbar from "@/components/layout/Navbar/navbar";
import Footer from "@/components/layout/Footer/footer";
import { image } from "motion/react-client";

// ─── DATA ────────────────────────────────────────────────────────────────────

const stats = [
  { value: "250+", label: "Artworks" },
  { value: "30+", label: "Artists" },
  { value: "10+", label: "Collections" },
  { value: "1000+", label: "Happy Clients" },
];

const categories = [
  {
    id: 1,
    title: "Resin Frames",
    designs: 42,
    icon: FiImage,
    // bg: "from-[#C9A46A]/20 to-[#EFE4D4]",
    image: "/images/collection/frames.png",
  },
  {
    id: 2,
    title: "Islamic Frames",
    designs: 35,
    icon: FiStar,
    // bg: "from-[#061A3A]/10 to-[#EFE4D4]",
    image: "/images/collection/islamic-frame.png",
  },
  {
    id: 3,
    title: "Resin Clocks",
    designs: 28,
    icon: FiClock,
    // bg: "from-[#C9A46A]/15 to-[#FAF6F0]",
    image: "/images/collection/clocks.png",
  },
  {
    id: 4,
    title: "Wedding Cards",
    designs: 18,
    icon: FiGift,
    // bg: "from-[#061A3A]/8 to-[#EFE4D4]",
    image: "/images/collection/weddin-cards.png",
  },
  {
    id: 5,
    title: "Wall Art",
    designs: 32,
    icon: FiGrid,
    // bg: "from-[#C9A46A]/20 to-[#FAF6F0]",
    image: "/images/collection/wall-art.png",
  },
  {
    id: 6,
    title: "Car Frames",
    designs: 15,
    icon: FiPackage,
    // bg: "from-[#061A3A]/10 to-[#EFE4D4]",
    image: "/images/collection/car-frames.png",
  },
  {
    id: 7,
    title: "Corporate Gifts",
    designs: 22,
    icon: FiUsers,
    // bg: "from-[#C9A46A]/15 to-[#FAF6F0]",
    image: "/images/collection/nikkah-frames.png",
  },
  {
    id: 8,
    title: "Bulk Orders",
    designs: null,
    icon: FiTruck,
    // bg: "from-[#061A3A]/8 to-[#EFE4D4]",
    image: "/images/collection/bulk-order.png",
  },
];

const products = [
  {
    id: 1,
    name: "Ayatul Kursi Frame",
    category: "Resin Frame",
    price: 3499,
    badge: "Bestseller",
    gradient: "from-[#071C36] via-[#0d2a50] to-[#1a3a60]",
    accent: "#C9A46A",
  },
  {
    id: 2,
    name: "Bismillah Calligraphy",
    category: "Resin Frame",
    price: 3299,
    badge: "New",
    gradient: "from-[#1a2a1a] via-[#2a3a2a] to-[#1a2a1a]",
    accent: "#C9A46A",
  },
  {
    id: 3,
    name: "Surah Ikhlas Frame",
    category: "Resin Frame",
    price: 2999,
    badge: null,
    gradient: "from-[#2a1a0a] via-[#3a2a1a] to-[#2a1a0a]",
    accent: "#D4AC78",
  },
  {
    id: 4,
    name: "Royal Blue Clock",
    category: "Resin Clock",
    price: 4499,
    badge: "Featured",
    gradient: "from-[#071C36] via-[#0d2a50] to-[#0a1a30]",
    accent: "#C9A46A",
  },
  {
    id: 5,
    name: "Golden Geode Frame",
    category: "Resin Frame",
    price: 3789,
    badge: null,
    gradient: "from-[#3a2a0a] via-[#4a3a1a] to-[#3a2a0a]",
    accent: "#D4AC78",
  },
  {
    id: 6,
    name: "Nikah Mubarak Card",
    category: "Wedding Card",
    price: 1299,
    badge: "Popular",
    gradient: "from-[#2a1a2a] via-[#3a2a3a] to-[#2a1a2a]",
    accent: "#C9A46A",
  },
  {
    id: 7,
    name: "Marble Wall Art",
    category: "Wall Art",
    price: 5499,
    badge: null,
    gradient: "from-[#1a1a2a] via-[#2a2a3a] to-[#1a1a2a]",
    accent: "#C9A46A",
  },
  {
    id: 8,
    name: "Personalised Car Frame",
    category: "Car Frame",
    price: 1899,
    badge: "New",
    gradient: "from-[#0a1a0a] via-[#1a2a1a] to-[#0a1a0a]",
    accent: "#D4AC78",
  },
];

const processSteps = [
  {
    icon: FiEdit,
    title: "Share Your Idea",
    desc: "Select from our collection or share your custom idea.",
  },
  {
    icon: FiCheckCircle,
    title: "Design Approval",
    desc: "We create a digital preview for your approval.",
  },
  {
    icon: FiHeart,
    title: "Handcrafted",
    desc: "Our artisans handcraft your piece with precision.",
  },
  {
    icon: FiStar,
    title: "Finishing Touch",
    desc: "Every piece is polished, detailed & quality checked.",
  },
  {
    icon: FiTruck,
    title: "Safe Delivery",
    desc: "Carefully packed and delivered to your doorstep.",
  },
];

const instaImages = [
  {
    id: 1,
    gradient: "from-[#071C36] via-[#0d2a50] to-[#1a3a60]",
    label: "Ayatul Kursi",
  },
  {
    id: 2,
    gradient: "from-[#2a1a0a] via-[#3a2a1a] to-[#4a3a2a]",
    label: "Bismillah Art",
  },
  {
    id: 3,
    gradient: "from-[#1a2a1a] via-[#2a3a2a] to-[#1a3a1a]",
    label: "Geode Frame",
  },
  {
    id: 4,
    gradient: "from-[#071C36] via-[#0a2040] to-[#071C36]",
    label: "Royal Clock",
  },
  {
    id: 5,
    gradient: "from-[#3a2a0a] via-[#4a3a1a] to-[#3a2a0a]",
    label: "Gold Geode",
  },
  {
    id: 6,
    gradient: "from-[#2a1a2a] via-[#3a2a3a] to-[#2a1a2a]",
    label: "Nikah Frame",
  },
  {
    id: 7,
    gradient: "from-[#1a1a2a] via-[#2a2a3a] to-[#1a1a2a]",
    label: "Marble Art",
  },
  {
    id: 8,
    gradient: "from-[#0a1a0a] via-[#1a2a1a] to-[#0a1a0a]",
    label: "Car Frame",
  },
];

const footerLinks = {
  Collections: [
    "Resin Frames",
    "Islamic Frames",
    "Resin Clocks",
    "Wedding Cards",
    "Wall Art",
    "Car Frames",
    "Corporate Gifts",
    "Bulk Orders",
  ],
  "Quick Links": [
    "Home",
    "Artists",
    "Exhibitions",
    "About",
    "Contact",
    "Custom Order",
  ],
  Support: [
    "FAQ",
    "Shipping & Delivery",
    "Returns",
    "Terms & Conditions",
    "Privacy Policy",
  ],
};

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

function ResinArt({
  gradient,
  accent = "#C9A46A",
  size = "100%",
  shape = "square",
  className = "",
}) {
  const id = `rg-${Math.random().toString(36).slice(2, 7)}`;
  return (
    <svg
      viewBox="0 0 300 300"
      width={size}
      height={size}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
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
      <circle
        cx="150"
        cy="150"
        r="150"
        fill={`url(#spot-${id})`}
        opacity="0.5"
      />
      <path
        d="M0,100 Q80,75 150,105 Q220,135 300,90"
        stroke="rgba(255,255,255,0.09)"
        strokeWidth="28"
        fill="none"
      />
      <path
        d="M0,190 Q100,165 180,200 Q250,225 300,175"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="38"
        fill="none"
      />
      <path
        d="M20,230 Q110,205 190,225 Q255,240 290,210"
        stroke={accent}
        strokeWidth="2.5"
        fill="none"
        filter={`url(#glow-${id})`}
        opacity="0.85"
      />
      <path
        d="M10,260 Q95,238 175,255 Q248,270 295,240"
        stroke={accent}
        strokeWidth="1.5"
        fill="none"
        opacity="0.55"
      />
      <path
        d="M60,40 Q140,65 160,110 Q180,145 220,120"
        stroke={accent}
        strokeWidth="1.8"
        fill="none"
        opacity="0.65"
      />
      <g transform="translate(150,148)" filter={`url(#glow-${id})`}>
        <ellipse
          cx="0"
          cy="-18"
          rx="62"
          ry="44"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          opacity="0.9"
        />
        <path
          d="M-42,8 Q-15,26 0,18 Q15,10 42,14"
          stroke={accent}
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-26,-38 Q0,-56 26,-38"
          stroke={accent}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-18,-12 Q0,-22 18,-12 Q26,-3 18,6 Q0,14 -18,6 Z"
          fill={accent}
          opacity="0.4"
        />
        <circle cx="-4" cy="-52" r="4.5" fill={accent} opacity="0.9" />
        <circle cx="4" cy="-62" r="3" fill={accent} opacity="0.7" />
        <path
          d="M-52,32 Q-24,42 0,37 Q24,32 52,42"
          stroke={accent}
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>
      {[55, 95, 135, 185, 230, 265, 45, 155, 200, 240, 75, 170].map((x, i) => (
        <circle
          key={i}
          cx={x}
          cy={22 + ((i * 24) % 256)}
          r={0.9 + (i % 4) * 0.55}
          fill={accent}
          opacity={0.35 + (i % 5) * 0.1}
        />
      ))}
    </svg>
  );
}

// ─── PRODUCT CARD (internal helper) ──────────────────────────────────────────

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
      className="group relative bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(6,26,58,0.06)] hover:shadow-[0_16px_50px_rgba(6,26,58,0.13)] transition-all duration-400 hover:-translate-y-1.5 hover:ring-1.5 hover:ring-[#C9A46A]/50"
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
          <FiHeart
            size={14}
            className={wished ? "fill-red-500 text-red-500" : "text-[#64748B]"}
          />
        </button>
      </div>
      <div className="p-4">
        <div className="text-[10px] font-medium text-[#C9A46A] uppercase tracking-widest mb-1">
          {product.category}
        </div>
        <h3 className="font-['Playfair_Display'] text-[#1E293B] text-[15px] font-semibold mb-2 leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <span className="font-['Playfair_Display'] text-[#061A3A] font-bold text-lg">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <button className="flex items-center gap-1.5 bg-[#F8F1E7] border border-[#EFE4D4] text-[#061A3A] text-[11px] font-semibold px-3 py-1.5 rounded-full hover:bg-[#061A3A] hover:text-white hover:border-[#061A3A] transition-all duration-250 group/btn">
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
  // Navbar state
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Product grid state
  const [filter, setFilter] = useState("All Categories");
  const [sort, setSort] = useState("Newest");
  const filterOptions = [
    "All Categories",
    "Resin Frame",
    "Resin Clock",
    "Wedding Card",
    "Wall Art",
    "Car Frame",
  ];
  const sortOptions = [
    "Newest",
    "Price: Low to High",
    "Price: High to Low",
    "Popular",
  ];
  const filtered =
    filter === "All Categories"
      ? products
      : products.filter((p) => p.category === filter);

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
  const categoriesInView = useInView(categoriesRef, {
    once: true,
    margin: "-60px",
  });
  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, margin: "-60px" });

  const navLinks = [
    "Home",
    "Collections",
    "Artists",
    "Exhibitions",
    "About",
    "Contact",
  ];
  const socials = [
    { Icon: FiFacebook, href: "#" },
    { Icon: FiInstagram, href: "#" },
    { Icon: FaPinterest, href: "#" },
    { Icon: FiYoutube, href: "#" },
  ];

  return (
    <div className="min-h-screen">
      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled ? "bg-white/92 backdrop-blur-xl shadow-[0_4px_30px_rgba(6,26,58,0.08)] py-3" : "bg-transparent py-5"}`}
      >
        <Navbar />
        {/* <div className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#C9A46A]/40 flex items-center justify-center">
              <span className="font-['Playfair_Display'] font-bold text-[#061A3A] text-[13px]">UG</span>
            </div>
            <div>
              <div className="font-['Playfair_Display'] font-bold text-[#061A3A] text-[15px] leading-none">URBAN GALLERY</div>
              <div className="text-[8px] tracking-[0.22em] text-[#C9A46A] uppercase">Resin Art</div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-7">
            {navLinks.map(l => (
              <a key={l} href="#" className={`text-[13px] font-medium transition-colors duration-200 relative group ${l === 'Collections' ? 'text-[#C9A46A]' : 'text-[#1E293B]/70 hover:text-[#1E293B]'}`}>
                {l}
                {l === 'Collections' && <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#C9A46A]" />}
                {l !== 'Collections' && <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#C9A46A] scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />}
              </a>
            ))}
          </div>

          <a href="#custom" className="flex items-center gap-2 bg-[#061A3A] text-white text-[12px] font-semibold tracking-wider uppercase px-5 py-2.5 rounded-full hover:bg-[#081D44] transition-all duration-300">
            <FiEdit size={13} />
            Custom Order
          </a>
        </div> */}
      </motion.nav>

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section
  className="relative min-h-[70vh] md:min-h-[85vh] flex items-center overflow-hidden bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: "url('/collection_hero.png')",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-white/10" />

  {/* Luxury Glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,164,106,0.15),transparent_40%)]" />

  {/* Glass Layer */}
  <div className="absolute inset-y-0 left-0 w-full md:w-[55%] bg-white/5 backdrop-blur-[1px]" />

  {/* Floating Particles */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full bg-[#C9A46A]"
        style={{
          width: 2 + (i % 4),
          height: 2 + (i % 4),
          left: `${5 + ((i * 4.5) % 90)}%`,
          top: `${10 + ((i * 4.8) % 80)}%`,
          opacity: 0.15,
        }}
        animate={{
          y: [0, -12, 0],
          opacity: [0.15, 0.4, 0.15],
        }}
        transition={{
          duration: 3 + (i % 3),
          repeat: Infinity,
          delay: i * 0.2,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>

  {/* Content */}
  <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-16 py-16 md:py-20">
    <div className="max-w-xl">

      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 text-[10px] md:text-[11px] font-medium tracking-[0.18em] uppercase text-[#64748B] mb-4 md:mb-8"
      >
        <span>Home</span>
        <span className="text-[#C9A46A]">•</span>
        <span className="text-[#C9A46A]">Collections</span>
      </motion.div>

      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="text-[10px] md:text-[11px] font-semibold tracking-[0.25em] uppercase text-[#C9A46A] mb-3"
      >
        Crafted With Purpose
      </motion.p>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="font-['Playfair_Display'] text-[44px] sm:text-[54px] md:text-6xl xl:text-7xl leading-[0.95] text-[#061A3A] mb-2"
      >
        Our
        <br />
        Collections
      </motion.h1>

      {/* Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="font-['Playfair_Display'] italic text-[24px] sm:text-[28px] md:text-4xl text-[#C9A46A] mb-5"
      >
        Curated for Eternity
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-[14px] sm:text-[15px] md:text-lg leading-7 text-[#475569] max-w-md mb-8"
      >
        Discover handcrafted resin art pieces where faith, elegance, and
        craftsmanship come together in every single detail.
      </motion.p>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-6 mb-8"
      >
        {stats.map(({ value, label }) => (
          <div key={label}>
            <div className="font-['Playfair_Display'] text-[24px] md:text-3xl font-bold text-[#061A3A]">
              {value}
            </div>
            <div className="text-[11px] text-[#64748B] mt-1">
              {label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
      >
        <a
          href="#products"
          className="group flex items-center justify-center gap-2 bg-[#061A3A] text-white px-6 py-3.5 rounded-full font-medium hover:bg-[#081D44] transition-all duration-300 w-full sm:w-auto"
        >
          Browse Collections
          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </a>

        <a
          href="#custom"
          className="border border-[#C9A46A] text-[#061A3A] px-6 py-3.5 rounded-full font-medium text-center hover:bg-[#C9A46A] hover:text-white transition-all duration-300 w-full sm:w-auto"
        >
          Custom Order
        </a>
      </motion.div>

    </div>
  </div>
</section>

      {/* ── CATEGORIES ─────────────────────────────────────────────────────── */}
      <section ref={categoriesRef} className="py-12 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 lg:px-16">
          {/* Mobile Slider */}
          <div className="md:hidden">
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
              {categories.map((cat, i) => {
                const Icon = cat.icon;

                return (
                  <motion.a
                    key={cat.id}
                    href="#products"
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    animate={categoriesInView ? "show" : "hidden"}
                    className="min-w-[140px] bg-white rounded-2xl overflow-hidden border border-[#EFE4D4] shadow-sm snap-start flex-shrink-0"
                  >
                    <div className="relative h-[120px] w-full">
                      <Image
                        src={cat.image}
                        alt={cat.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="p-3 text-center">
                      <div className="w-8 h-8 rounded-full bg-[#F8F1E7] border border-[#E8D8C0] flex items-center justify-center mx-auto mb-2">
                        <Icon size={14} className="text-[#C9A46A]" />
                      </div>

                      <h3 className="text-[13px] font-semibold text-[#1E293B]">
                        {cat.title}
                      </h3>

                      <p className="text-[11px] text-[#64748B] mt-1">
                        {cat.designs ? `${cat.designs} Designs` : "Custom"}
                      </p>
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
                <motion.a
                  key={cat.id}
                  href="#products"
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={categoriesInView ? "show" : "hidden"}
                  whileHover={{ y: -6 }}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#EFE4D4] shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-3 text-center">
                    <div className="w-8 h-8 rounded-full bg-[#F8F1E7] border border-[#E8D8C0] flex items-center justify-center mx-auto mb-2">
                      <Icon size={14} className="text-[#C9A46A]" />
                    </div>

                    <h3 className="text-[13px] font-semibold text-[#1E293B]">
                      {cat.title}
                    </h3>

                    <p className="text-[11px] text-[#64748B] mt-1">
                      {cat.designs ? `${cat.designs} Designs` : "Custom"}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED COLLECTION ────────────────────────────────────────────── */}
      <section className="py-4 px-6 lg:px-16 max-w-7xl mx-auto">
  <SectionReveal>
    <div
      className="relative overflow-hidden rounded-3xl"
      style={{
        minHeight: 420,
        backgroundImage: "url('/collection_sec1.png')", // your generated image
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for text readability */}
      <div className="absolute inset-0 " />

      {/* Content */}
      <div
        className="relative z-10 flex items-center h-full px-8 md:px-14 lg:px-20 py-12"
        style={{ minHeight: 420 }}
      >
        <div className="max-w-lg">
          <div className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#C9A46A] mb-4">
            Featured Collection
          </div>

          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-white leading-[1.05] mb-5">
            The Royal
            <br />
            Collection
          </h2>

          <div className="h-px w-14 bg-gradient-to-r from-[#C9A46A] to-transparent mb-6" />

          <p className="text-white/75 text-sm md:text-base leading-relaxed mb-8 max-w-md">
            Experience handcrafted resin masterpieces infused with
            elegance and spirituality. Each piece tells a story of
            devotion and artistry.
          </p>

          <motion.a
            href="#products"
            whileHover={{ x: 4 }}
            className="inline-flex items-center gap-2 bg-[#C9A46A] text-white text-[13px] font-semibold tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-[#b8934f] transition-all duration-300 hover:shadow-[0_6px_24px_rgba(201,164,106,0.4)] group"
          >
            Explore Collection

            <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
          </motion.a>
        </div>
      </div>
    </div>
  </SectionReveal>
</section>

      {/* ── PRODUCT GRID ───────────────────────────────────────────────────── */}
      <section id="products" className="py-20 bg-[#F8F1E7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <SectionReveal className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="font-['Playfair_Display'] text-3xl text-[#061A3A] font-semibold">
              All Artworks
            </h2>
            <div className="flex flex-wrap gap-3">
              <div className="relative">
                <label className="text-[11px] text-[#64748B] font-medium mr-2">
                  Filter By
                </label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="appearance-none bg-white border border-[#EFE4D4] text-[#1E293B] text-[13px] font-medium px-4 pr-8 py-2 rounded-full cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#C9A46A]"
                >
                  {filterOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <FiChevronDown
                  size={14}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"
                />
              </div>
              <div className="relative">
                <label className="text-[11px] text-[#64748B] font-medium mr-2">
                  Sort By
                </label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none bg-white border border-[#EFE4D4] text-[#1E293B] text-[13px] font-medium px-4 pr-8 py-2 rounded-full cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#C9A46A]"
                >
                  {sortOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <FiChevronDown
                  size={14}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"
                />
              </div>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>

          <SectionReveal className="text-center mt-12">
            <button className="group inline-flex items-center gap-2 bg-[#061A3A] text-white text-[13px] font-semibold tracking-wider uppercase px-8 py-3.5 rounded-full hover:bg-[#081D44] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(6,26,58,0.3)]">
              View More Artworks
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </SectionReveal>
        </div>
      </section>

      {/* ── CUSTOM ORDER CTA ───────────────────────────────────────────────── */}
      <section id="custom" className="px-6 lg:px-16 pb-4 max-w-7xl mx-auto">
        <SectionReveal>
          <div
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#061A3A] via-[#081D44] to-[#0a2050]"
            style={{ minHeight: 130 }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 60% 90% at 90% 50%, #C9A46A33 0%, transparent 60%)",
              }}
            />
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-[#C9A46A]"
                style={{
                  width: 2 + (i % 3),
                  height: 2 + (i % 3),
                  left: `${5 + ((i * 7.8) % 88)}%`,
                  top: `${12 + ((i * 8.3) % 76)}%`,
                  opacity: 0.08 + (i % 4) * 0.04,
                }}
              />
            ))}

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center p-8 md:p-10 lg:p-12">
              <div className="flex items-start gap-4 md:col-span-2">
                <div className="w-12 h-12 rounded-full bg-white/8 border border-[#C9A46A]/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <FiEdit size={20} className="text-[#C9A46A]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-white text-xl lg:text-2xl font-semibold mb-2">
                    Can't Find Your Perfect Piece?
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                    We create custom resin artworks tailored to your vision.
                    Let's bring your idea to life.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6">
                <div className="w-20 h-20 rounded-full overflow-hidden opacity-60 flex-shrink-0 hidden lg:block">
                  <ResinArt
                    gradient="from-[#071C36] to-[#1a3a60]"
                    accent="#C9A46A"
                    shape="circle"
                    size="100%"
                    className="w-full h-full"
                  />
                </div>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative overflow-hidden group flex items-center gap-2 bg-[#C9A46A] text-white text-[13px] font-semibold tracking-wider uppercase px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_6px_24px_rgba(201,164,106,0.45)] whitespace-nowrap"
                >
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out" />
                  Start Custom Order
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                </motion.a>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ── CREATION PROCESS ───────────────────────────────────────────────── */}
      <section ref={processRef} className="py-20 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-14">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={processInView ? "show" : "hidden"}
              className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C9A46A] mb-3"
            >
              How We Create
            </motion.div>
            <motion.h2
              custom={0.5}
              variants={fadeUp}
              initial="hidden"
              animate={processInView ? "show" : "hidden"}
              className="font-['Playfair_Display'] text-4xl lg:text-5xl text-[#061A3A]"
            >
              Our Creation Process
            </motion.h2>
          </div>

          {/* Desktop horizontal timeline */}
          <div className="hidden md:block relative">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={processInView ? { scaleX: 1 } : {}}
              transition={{
                duration: 1.4,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute top-[52px] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#C9A46A] to-transparent origin-left"
            />
            <div className="grid grid-cols-5 gap-4">
              {processSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={i}
                    custom={i * 0.15}
                    variants={fadeUp}
                    initial="hidden"
                    animate={processInView ? "show" : "hidden"}
                    whileHover={{ y: -6 }}
                    className="flex flex-col items-center text-center group cursor-default"
                  >
                    <div className="relative mb-6 z-10">
                      <div className="w-[104px] h-[104px] rounded-full bg-white border-2 border-[#EFE4D4] flex items-center justify-center shadow-[0_4px_20px_rgba(6,26,58,0.08)] group-hover:border-[#C9A46A] group-hover:shadow-[0_6px_24px_rgba(201,164,106,0.25)] transition-all duration-350">
                        <Icon size={28} className="text-[#C9A46A]" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C9A46A] flex items-center justify-center">
                        <span className="text-white text-[9px] font-bold">
                          0{i + 1}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-['Playfair_Display'] text-[#061A3A] text-base font-semibold mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[#64748B] text-[12px] leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile vertical */}
          <div className="md:hidden space-y-0">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={i}
                  custom={i * 0.1}
                  variants={fadeUp}
                  initial="hidden"
                  animate={processInView ? "show" : "hidden"}
                  className="flex gap-5 relative pb-8"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-[#EFE4D4] flex items-center justify-center shadow-sm flex-shrink-0 z-10">
                      <Icon size={18} className="text-[#C9A46A]" />
                    </div>
                    {i < processSteps.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-[#C9A46A]/50 to-[#C9A46A]/10 mt-2 min-h-[32px]" />
                    )}
                  </div>
                  <div className="pt-1">
                    <div className="text-[10px] font-bold text-[#C9A46A] mb-1">
                      0{i + 1}
                    </div>
                    <h3 className="font-['Playfair_Display'] text-[#061A3A] text-[15px] font-semibold mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[#64748B] text-[13px] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM GALLERY ──────────────────────────────────────────────── */}
      <section className="py-20 bg-[#F8F1E7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <SectionReveal className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <h2 className="font-['Playfair_Display'] text-3xl text-[#061A3A]">
                From Our Instagram
              </h2>
              <FiInstagram size={22} className="text-[#C9A46A] mt-1" />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[11px] font-semibold tracking-widest text-[#64748B] uppercase hidden sm:block">
                Follow Us
              </span>
              <span className="font-medium text-[#C9A46A] text-sm hidden sm:block">
                @urbangallery
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => scrollInsta(-1)}
                  disabled={!canScrollLeft}
                  className="w-9 h-9 rounded-full border border-[#EFE4D4] bg-white flex items-center justify-center text-[#64748B] hover:border-[#C9A46A] hover:text-[#C9A46A] disabled:opacity-30 transition-all duration-200"
                >
                  <FiChevronLeft size={16} />
                </button>
                <button
                  onClick={() => scrollInsta(1)}
                  disabled={!canScrollRight}
                  className="w-9 h-9 rounded-full border border-[#EFE4D4] bg-white flex items-center justify-center text-[#64748B] hover:border-[#C9A46A] hover:text-[#C9A46A] disabled:opacity-30 transition-all duration-200"
                >
                  <FiChevronRight size={16} />
                </button>
              </div>
            </div>
          </SectionReveal>

          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-4 overflow-x-auto pb-2 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {instaImages.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="relative flex-shrink-0 w-52 h-52 rounded-2xl overflow-hidden cursor-pointer group"
              >
                <ResinArt
                  gradient={img.gradient}
                  accent="#C9A46A"
                  size="100%"
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-[#061A3A]/0 group-hover:bg-[#061A3A]/65 transition-all duration-350 rounded-2xl flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <FiInstagram size={22} className="text-white" />
                  <span className="text-white text-[12px] font-semibold">
                    {img.label}
                  </span>
                  <span className="text-[#C9A46A] text-[11px]">
                    View Post →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#FAF6F0] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A46A]/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A46A]/30 to-transparent" />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse, rgba(201,164,106,0.08) 0%, transparent 70%)",
            }}
          />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 rounded-full border border-[#C9A46A]/10" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full border border-[#C9A46A]/10" />
        </div>

        <div className="absolute bottom-0 left-8 opacity-25 hidden lg:block">
          <div className="w-32 h-32 rounded-full overflow-hidden">
            <ResinArt
              gradient="from-[#3a2a0a] to-[#4a3a1a]"
              accent="#C9A46A"
              shape="circle"
              size="100%"
            />
          </div>
          <div className="w-16 h-2 bg-[#EFE4D4] rounded-full mx-auto mt-1 blur-sm" />
        </div>

        {/* <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 text-center">
          <SectionReveal>
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C9A46A] mb-4">Urban Gallery</p>
            <h2 className="font-['Playfair_Display'] text-5xl lg:text-6xl text-[#061A3A] leading-[1.08] mb-4">
              Every piece has a story.
            </h2>
            <p className="font-['Playfair_Display'] italic text-3xl lg:text-4xl text-[#C9A46A] mb-8">
              Find the one that speaks to you.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.a href="#products" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="group relative overflow-hidden flex items-center gap-2 bg-[#061A3A] text-white text-[13px] font-semibold tracking-wider uppercase px-8 py-4 rounded-full hover:bg-[#081D44] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(6,26,58,0.3)]">
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700" />
                Browse Collections <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a href="#custom" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 border border-[#061A3A] text-[#061A3A] text-[13px] font-semibold tracking-wider uppercase px-8 py-4 rounded-full hover:bg-[#061A3A] hover:text-white transition-all duration-300">
                Custom Order <FiArrowRight />
              </motion.a>
            </div>
          </SectionReveal>
        </div> */}
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      {/* <footer className="bg-gradient-to-br from-[#061A3A] via-[#081D44] to-[#0a2050] relative overflow-hidden">
        <div className="h-px bg-gradient-to-r from-transparent via-[#C9A46A]/50 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,164,106,0.06) 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
            //Brand col
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full border border-[#C9A46A]/40 flex items-center justify-center">
                  <span className="font-['Playfair_Display'] font-bold text-[#C9A46A] text-sm">UG</span>
                </div>
                <div>
                  <div className="font-['Playfair_Display'] font-bold text-white text-sm leading-none">URBAN GALLERY</div>
                  <div className="text-[9px] tracking-[0.2em] text-[#C9A46A]/60 uppercase mt-0.5">Resin Art</div>
                </div>
              </div>
              <p className="text-white/35 text-[13px] leading-relaxed mb-5 max-w-[180px]">
                Where resin art meets emotions. Discover, collect and cherish unique masterpieces.
              </p>
              <div className="flex gap-3">
                {socials.map(({ Icon, href }, i) => (
                  <a key={i} href={href} className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/35 hover:border-[#C9A46A] hover:text-[#C9A46A] transition-all duration-200">
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            // Link columns 
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-[10px] tracking-[0.25em] uppercase text-[#C9A46A] font-semibold mb-4">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-white/40 text-[13px] hover:text-[#C9A46A] transition-colors duration-200">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            // Contact
            <div>
              <h4 className="text-[10px] tracking-[0.25em] uppercase text-[#C9A46A] font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-3.5">
                <li className="flex gap-3 items-start">
                  <FiMapPin size={13} className="text-[#C9A46A] mt-0.5 flex-shrink-0" />
                  <span className="text-white/40 text-[13px] leading-relaxed">123 Art Street, Creative City, IN 560001</span>
                </li>
                <li className="flex gap-3 items-center">
                  <FiMail size={13} className="text-[#C9A46A] flex-shrink-0" />
                  <a href="mailto:hello@urbangallery.com" className="text-white/40 text-[13px] hover:text-[#C9A46A] transition-colors">hello@urbangallery.com</a>
                </li>
                <li className="flex gap-3 items-center">
                  <FiPhone size={13} className="text-[#C9A46A] flex-shrink-0" />
                  <a href="tel:+919876543210" className="text-white/40 text-[13px] hover:text-[#C9A46A] transition-colors">+91 98765 43210</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/8 pt-6 text-center">
            <p className="text-white/25 text-[12px]">© 2024 Urban Gallery. All rights reserved.</p>
          </div>
        </div>
      </footer> */}
      <Footer />
    </div>
  );
}
