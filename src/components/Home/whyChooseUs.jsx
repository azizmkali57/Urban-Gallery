"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  BsAward,
  BsClock,
  BsHeart,
  BsPalette,
  BsShield,
  BsTruck,
} from "react-icons/bs";

const reasons = [
  {
    Icon: BsPalette,
    title: "100% Handcrafted",
    desc: "Every piece is individually hand-poured and finished by our artisans — no two pieces are identical.",
  },
  {
    Icon: BsShield,
    title: "Premium Materials",
    desc: "We use UV-resistant, crystal-clear epoxy resin with real gold leaf and professional pigments.",
  },
  {
    Icon: BsClock,
    title: "Ready in 7–10 Days",
    desc: "Most custom orders are completed and dispatched within 7–10 business days of confirmation.",
  },
  {
    Icon: BsTruck,
    title: "Worldwide Shipping",
    desc: "We ship your precious pieces safely, packaged with care, to any corner of the world.",
  },
  {
    Icon: BsAward,
    title: "500+ Happy Clients",
    desc: "Hundreds of families, couples, and businesses trust Urban Gallery for their most special gifts.",
  },
  {
    Icon: BsHeart,
    title: "Personal Touch",
    desc: "We consult directly with each client to ensure your vision is brought to life exactly as imagined.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
  id="about"
  className="relative py-20 md:py-28 overflow-hidden"
>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/whyChoose.jpeg"
          alt="Luxury Resin Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Dark Overlay */}
      <div className="absolute inset-0 bg-[#04152D]/65" />

      {/* Gradient Overlay */}
      <div className="absolute " />

      {/* Decorative */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AC78]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AC78]/40 to-transparent" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#D4AC78]/10 blur-3xl pointer-events-none" />
      
      {/* Gold gradient blur */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className="relative max-w-7xl mx-auto px-5 md:px-10 lg:px-16"
      >
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-poppins text-xs tracking-[0.3em] uppercase text-gold mb-3"
          >
            Why Choose Us
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl text-white leading-tight mb-4"
          >
            Crafted with purpose,
            <br />
            <span className="italic text-gold">finished with love</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="gold-divider"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-black/20 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:bg-black/25 hover:border-[#D4AC78]/40 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#D4AC78]/15 border border-[#D4AC78]/25 flex items-center justify-center mb-5 group-hover:bg-[#D4AC78]/25 transition-all duration-300">
                <Icon size={20} className="text-gold" />
              </div>
              <h3 className="font-playfair text-lg text-white font-semibold mb-2">
                {title}
              </h3>
              <p className="font-poppins text-white/50 text-[13px] leading-relaxed">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="grid grid-cols-3 gap-4 mt-14 pt-10 border-t border-white/15"
        >
          {[
            { value: "500+", label: "Happy Clients" },
            { value: "50+", label: "Design Styles" },
            { value: "20+", label: "Countries Served" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-playfair text-3xl md:text-4xl text-gold font-bold">
                {value}
              </div>
              <div className="font-poppins text-white/40 text-xs mt-1">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
