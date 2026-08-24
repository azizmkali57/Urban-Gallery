"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/Collection" },
  { label: "About Us", href: "/AboutUs" },
  { label: "Gallery", href: "/#collections" },
  { label: "Contact", href: "/Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      {/* ================= DESKTOP NAVBAR ================= */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 hidden md:block ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/logo.png"
              alt="Urban Gallery Logo"
              className="h-10 lg:h-12 w-auto object-contain"
            />
          </Link>

          {/* Nav Links */}
          <nav className="flex items-center gap-6 lg:gap-8">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`font-poppins text-[13px] font-medium transition-colors duration-200 relative group ${
                  isActive(href)
                    ? "text-[#C49B63]"
                    : "text-[#1F2937]/70 hover:text-[#1F2937]"
                }`}
              >
                {label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-[#C49B63] transition-all duration-300 ${
                    isActive(href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white border border-[#C49B63]/30 text-[#1F2937] font-poppins text-sm font-medium px-4 lg:px-5 py-2.5 rounded-full shadow-sm hover:border-[#C49B63] hover:shadow-md transition-all duration-300"
            >
              <MessageCircle size={15} className="text-[#C49B63]" />
              <span className="hidden lg:inline">Custom Order</span>
              <span className="lg:hidden">Order</span>
            </a>
          </div>
        </div>
      </motion.header>

      {/* ================= MOBILE HEADER ================= */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-white/95 backdrop-blur-xl shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/logo.png"
              alt="Urban Gallery Logo"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-white border border-[#C49B63]/30 text-[#1F2937] font-poppins text-xs font-medium px-3 py-2 rounded-full shadow-sm"
            >
              <MessageCircle size={12} className="text-[#C49B63]" />
              Order
            </a>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="w-9 h-9 rounded-full bg-[#111827] flex items-center justify-center text-white"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ================= MOBILE MENU OVERLAY ================= */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-[#0D1520]/95 backdrop-blur-xl"
              onClick={() => setMobileOpen(false)}
            />

            {/* Menu panel */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 flex flex-col items-center justify-center h-full gap-1 px-6"
            >
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white"
              >
                <X size={18} />
              </button>

              {navLinks.map(({ label, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                  className="w-full max-w-xs"
                >
                  <Link
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`block text-center font-serif text-2xl sm:text-3xl py-3 transition-colors duration-200 ${
                      isActive(href)
                        ? "text-[#C49B63]"
                        : "text-white/85 hover:text-[#C49B63]"
                    }`}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setMobileOpen(false)}
                className="mt-8 flex items-center gap-2 bg-[#C49B63] text-[#111827] font-medium text-sm px-6 py-3 rounded-full"
              >
                <MessageCircle size={16} />
                Custom Order on WhatsApp
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}