"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/variants";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 z-[999] flex items-center justify-between px-[4%] py-4 transition-all duration-300 ${
        scrolled
          ? "bg-bg/70 backdrop-blur-xl border-b border-white/[0.07] shadow-lg"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <a href="/" className="font-head text-[1.3rem] font-extrabold gradient-text tracking-tight">
        ◈ CryptoVault
      </a>

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-muted text-sm hover:text-white transition-colors duration-200 tracking-wide"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <motion.a
        href="#pricing"
        whileHover={{ scale: 1.03, opacity: 0.88 }}
        whileTap={{ scale: 0.97 }}
        className="hidden md:inline-flex items-center gap-1 bg-gradient-to-r from-green to-blue text-black font-head font-bold text-sm px-5 py-2.5 rounded-full cursor-pointer glow-green transition-all duration-200"
      >
        Get Started →
      </motion.a>

      {/* Mobile Toggle */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-1"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <span className={`w-6 h-0.5 bg-white block transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`w-6 h-0.5 bg-white block transition-all ${mobileOpen ? "opacity-0" : ""}`} />
        <span className={`w-6 h-0.5 bg-white block transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-surface border-b border-white/[0.07] p-6 flex flex-col gap-4 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-muted hover:text-white transition-colors text-sm py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#pricing"
            className="inline-flex justify-center bg-gradient-to-r from-green to-blue text-black font-bold text-sm px-5 py-2.5 rounded-full mt-2"
          >
            Get Started →
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
