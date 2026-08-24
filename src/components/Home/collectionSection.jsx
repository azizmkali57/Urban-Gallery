"use client";

import { useId } from 'react';
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BsArrowRight, BsChevronLeft, BsChevronRight } from "react-icons/bs";

const collections = [
  {
    id: "frames",
    title: "Frames",
    subtitle: "Fully Customisable",
    description:
      "Preserve your most cherished photographs in handcrafted resin frames with gold detailing.",
    gradient: "from-[#2a3a2a] to-[#1a2a1a]",
    accent: "#8aab6a",
    image: "/images/collection/frames.png",
  },
  {
    id: "nikkah-frames",
    title: "Nikkah Frames",
    subtitle: "Cherish your sacred beginning",
    description:
      "Celebrate the sacred bond of marriage with our exclusively crafted Nikkah keepsakes.",
    gradient: "from-[#3a2a1a] to-[#2a1a0a]",
    accent: "#D4AC78",
    image: "/images/collection/nikkah-frames.png",
  },
  {
    id: "wedding-cards",
    title: "Wedding Cards",
    subtitle: "Elegant designs, unforgettable impressions",
    description:
      "Luxurious wedding invitations and cards that set the tone for your perfect day.",
    gradient: "from-[#1a2a3a] to-[#0a1a2a]",
    accent: "#78a8D4",
    image: "/images/collection/weddin-cards.png",
  },
  {
    id: "clocks",
    title: "Clocks",
    subtitle: "Timeless beauty that keeps memories",
    description:
      "Functional art pieces that adorn your walls and mark every precious moment.",
    gradient: "from-[#2a2a3a] to-[#1a1a2a]",
    accent: "#a078D4",
    image: "/images/collection/clocks.png",
  },
  {
    id: "wall-art",
    title: "Wall Art",
    subtitle: "Make your walls speak elegance",
    description:
      "Statement pieces in large formats — Islamic calligraphy, abstract resin, and custom motifs.",
    gradient: "from-[#3a1a1a] to-[#2a0a0a]",
    accent: "#D47878",
    image: "/images/collection/wall-art.png",
  },
  {
    id: "bulk-orders",
    title: "Bulk Orders",
    subtitle: "Perfect for weddings, events & corporate gifts",
    description:
      "Custom wholesale orders crafted with the same care and quality as individual pieces.",
    gradient: "from-[#1a3a2a] to-[#0a2a1a]",
    accent: "#78D4a0",
    image: "/images/collection/bulk-order.png",
  },
  {
    id: "car-frames",
    title: "Car Frames",
    subtitle: "Carry your memories, everywhere",
    description:
      "Miniature resin art designed for your dashboard — elegance on every journey.",
    gradient: "from-[#2a1a3a] to-[#1a0a2a]",
    accent: "#D4a078",
    image: "/images/collection/car-frames.png",
  },
];

const CollectionCard = ({ item, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex-shrink-0 w-[260px] md:w-auto rounded-3xl overflow-hidden cursor-pointer h-[240px]"
    >
      {/* Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-700 group-hover:scale-105`}
      />

      {/* Ambient glow */}
      <div
        className="absolute top-8 right-8 w-24 h-24 rounded-full blur-2xl opacity-30 transition-opacity duration-500 group-hover:opacity-50"
        style={{ background: item.accent }}
      />

      <div className="relative h-52 overflow-hidden rounded-[32px]">
        {/* Product Image */}
        <img
          src={item.image}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Gradient Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-85`}
        />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between p-6">
          <div>
            <span
              className="text-xs font-medium uppercase tracking-wider"
              style={{ color: item.accent }}
            >
              {item.title}
            </span>

            <h3 className="mt-2 text-2xl font-light text-white">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-white/70 max-w-[180px]">
              {item.subtitle}
            </p>
          </div>

          <button className="text-white text-sm flex items-center gap-2 hover:gap-3 transition-all duration-300">
            Explore
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/60 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </motion.div>
  );
};

export default function Collections() {
  const sliderRef = useRef(null);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  const scroll = (dir) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: dir * 290, behavior: "smooth" });
    }
  };

  return (
    <section id="collections" className="py-20 md:py-28 overflow-hidden">
      {/* Header */}
      <div ref={titleRef} className="text-center mb-14 px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label mb-3"
        >
          Explore Our
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-title mb-4"
        >
          Signature Collections
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={titleInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="gold-divider mb-5"
        />
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-poppins text-charcoal/60 text-sm md:text-base max-w-md mx-auto leading-relaxed"
        >
          Each piece is more than décor — it's your story, <br /> preserved in
          resin.
        </motion.p>
      </div>

      {/* Desktop Grid */}
      <div className="hidden md:block max-w-7xl mx-auto px-10 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {collections.slice(0, 4).map((item, i) => (
            <CollectionCard key={item.id} item={item} index={i} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-5 mt-5">
          {collections.slice(4).map((item, i) => (
            <CollectionCard key={item.id} item={item} index={i + 4} />
          ))}
        </div>
      </div>

      {/* Mobile Horizontal Slider */}
      <div className="md:hidden">
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-5 pb-4"
        >
          {collections.map((item, i) => (
            <CollectionCard key={item.id} item={item} index={i} />
          ))}
        </div>
        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() =>
                sliderRef.current?.scrollTo({
                  left: i * 290,
                  behavior: "smooth",
                })
              }
              className={`rounded-full transition-all duration-300 ${
                i === 0 ? "w-6 h-2 bg-gold" : "w-2 h-2 bg-gold/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop scroll controls */}
      <div className="hidden md:flex justify-center gap-3 mt-10">
        <button
          onClick={() => scroll(-1)}
          className="w-11 h-11 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300"
        >
          <BsChevronLeft size={18} />
        </button>
        <button
          onClick={() => scroll(1)}
          className="w-11 h-11 rounded-full bg-gold flex items-center justify-center text-white hover:bg-gold-light transition-all duration-300"
        >
          <BsChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}