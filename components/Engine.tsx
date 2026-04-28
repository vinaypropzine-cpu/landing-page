"use client";
import { motion } from "framer-motion";

const products = [
  {
    title: "Token Engine",
    tag: "INFRASTRUCTURE",
    desc: "The core engine for RWA tokenization. Standardizing assets into regulated digital tokens with built-in compliance logic for ERC-3643 standards.",
    accent: "text-blue-500",
    id: "01"
  },
  {
    title: "Lifecycle Engine",
    tag: "MANAGEMENT",
    desc: "Managing the entire asset journey. Automating cap table tracking, corporate actions, and secondary market liquidity distribution in real-time.",
    accent: "text-purple-500",
    id: "02"
  },
  {
    title: "Financial Engine", // Replaced Custodian
    tag: "SETTLEMENT",
    desc: "Automated financial rails for real-time settlement. Integrating on-chain payments with legacy banking systems to ensure seamless RWA capital flow.",
    accent: "text-orange-500",
    id: "03"
  }
];

export default function Product() {
  return (
    <section className="relative bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* LEFT SIDE: STICKY HEADING (Inspired by Febel 08.01.37) */}
          <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center py-20 lg:py-0">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="space-y-6"
            >
              <span className="text-blue-500 text-xs font-bold tracking-[0.4em] uppercase">
                The Paradigm Shift
              </span>
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
                World is shifting towards tokenization.
              </h2>
              <p className="text-gray-500 text-xl max-w-md leading-relaxed">
                We are moving from a world of siloed, slow-moving assets to a global, 24/7 programmable economy.
              </p>
            </motion.div>
          </div>

          {/* RIGHT SIDE: SCROLLING PRODUCTS (Style matched to Vision.tsx) */}
          <div className="space-y-32 lg:py-40 pb-20">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="relative group"
              >
                {/* Background Large ID (Style from Vision.tsx) */}
                <span className="absolute -left-10 -top-10 text-[10rem] font-black text-white/[0.02] select-none italic group-hover:text-white/[0.04] transition-colors">
                  {product.id}
                </span>

                <div className="relative z-10 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="h-px w-8 bg-gray-800" />
                    <span className={`text-[10px] font-bold tracking-[0.3em] uppercase ${product.accent}`}>
                      {product.tag}
                    </span>
                  </div>

                  <h3 className="text-5xl md:text-6xl font-bold tracking-tight">
                    {product.title}
                  </h3>

                  <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
                    {product.desc}
                  </p>

                  <div className="pt-4">
                    <button className="px-8 py-3 rounded-full border border-white/10 glass text-sm font-bold hover:bg-white/5 hover:border-white/20 transition-all flex items-center gap-3 group">
                      Learn More
                      <span className={`${product.accent} transition-transform group-hover:translate-x-1`}>
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
      
      {/* SECTION DIVIDER */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}