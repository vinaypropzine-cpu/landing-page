"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const products = [
  { name: "Token Engine", href: "#token-engine", desc: "Institutional RWA standardization" },
  { name: "Life Cycle Engine", href: "#lifecycle-engine", desc: "End-to-end asset management" },
  { name: "Custodian", href: "#custodian", desc: "MPC-secured digital vault" }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);

  // Handle scroll effect for glassmorphism transition
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        isScrolled ? "py-4 bg-[#0a0a0a]/80 backdrop-blur-3xl border-b border-white/5" : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* 1. BRAND LOGO: Bold Institutional Style */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.4)]" />
          <span className="text-xl font-black tracking-tighter text-white uppercase italic">
            Pilot Project
          </span>
        </Link>

        {/* 2. NAVIGATION LINKS: Minimalist */}
        <div className="hidden md:flex items-center gap-10">
          <Link 
            href="#vision" 
            className="text-[11px] font-bold tracking-[0.3em] text-gray-400 hover:text-blue-500 transition-colors uppercase"
          >
            Vision
          </Link>

          {/* PRODUCT DROPDOWN */}
          <div 
            className="relative"
            onMouseEnter={() => setIsProductOpen(true)}
            onMouseLeave={() => setIsProductOpen(false)}
          >
            <button className="flex items-center gap-2 text-[11px] font-bold tracking-[0.3em] text-gray-400 hover:text-blue-500 transition-colors uppercase">
              Product
              <span className={`text-[8px] transition-transform duration-300 ${isProductOpen ? "rotate-180" : ""}`}>▼</span>
            </button>

            <AnimatePresence>
              {isProductOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                  className="absolute top-full -left-10 mt-4 w-72 glass p-4 rounded-[2rem] border border-white/10 bg-[#0d0d0d]/95 backdrop-blur-3xl shadow-2xl"
                >
                  <div className="space-y-1">
                    {products.map((item) => (
                      <Link 
                        key={item.name} 
                        href={item.href}
                        className="block p-4 rounded-2xl hover:bg-white/5 transition-all group/item"
                      >
                        <p className="text-xs font-bold text-white mb-1 group-hover/item:text-blue-500">{item.name}</p>
                        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-tighter">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3. CTA BUTTON: Matched to Hero/Form */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link 
            href="#contact" 
            className="px-8 py-3 rounded-full bg-blue-600 text-white text-[11px] font-black tracking-[0.2em] uppercase hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center gap-3"
          >
            Talk to us <span className="text-lg">→</span>
          </Link>
        </motion.div>

      </div>
    </nav>
  );
}