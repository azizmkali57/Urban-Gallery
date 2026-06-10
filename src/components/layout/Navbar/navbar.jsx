"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  MessageCircle,
  Home,
  Grid,
  Sparkles,
  Image,
  Users,
  Mail,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Collections", href: "#collections" },
  { label: "Custom Order", href: "#customisation" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const mobileNavIcons = [
  { label: "Home", href: "#hero", Icon: Home },
  { label: "Collections", href: "#collections", Icon: Grid },
  { label: "Customisation", href: "#customisation", Icon: Sparkles },
  { label: "Gallery", href: "#gallery", Icon: Image },
  { label: "About Us", href: "#about", Icon: Users },
  { label: "Contact", href: "#contact", Icon: Mail },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop Navbar */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 hidden md:block ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-luxury py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Urban Gallery Logo"
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </div>
          </a>

          {/* Nav Links */}
          <nav className="flex items-center gap-7">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setActiveLink(label)}
                className={`font-poppins text-[13px] font-medium transition-colors duration-200 relative group ${
                  activeLink === label
                    ? "text-gold"
                    : "text-navy/70 hover:text-navy"
                }`}
              >
                {label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                    activeLink === label ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/923001234567"
              className="flex items-center gap-2 bg-white border border-gold/30 text-navy font-poppins text-sm font-medium px-5 py-2.5 rounded-full shadow-sm hover:shadow-gold hover:border-gold transition-all duration-300"
            >
              <MessageCircle size={15} className="text-gold" />
              Custom Order
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white hover:bg-navy-light transition-colors duration-300"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Header */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-luxury"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <a href="#hero" className="flex items-center gap-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Urban Gallery Logo"
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </div>
          </a>
          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/923001234567"
              className="flex items-center gap-1.5 bg-white border border-gold/30 text-navy font-poppins text-xs font-medium px-3 py-2 rounded-full"
            >
              <MessageCircle size={12} className="text-gold" />
              Order
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-9 h-9 rounded-full bg-navy flex items-center justify-center text-white"
            >
              {mobileOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 md:hidden"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white"
            >
              <X size={18} />
            </button>
            {navLinks.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-playfair text-3xl text-white/80 hover:text-gold transition-colors duration-200"
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Side Nav (floating pill) */}
      {/* <motion.nav
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-1 glass-card rounded-2xl py-4 px-3 shadow-luxury"
      >
        {mobileNavIcons.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-gold/10 group transition-all duration-200"
            title={label}
          >
            <Icon size={16} className="text-navy/50 group-hover:text-gold transition-colors duration-200" />
            <span className="font-poppins text-[9px] text-navy/40 group-hover:text-gold transition-colors duration-200">{label}</span>
          </a>
        ))}
      </motion.nav> */}
    </>
  );
}
