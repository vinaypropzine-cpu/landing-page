"use client";
import { motion } from "framer-motion";

const products = [
  {
    title: "Custodian",
    description: "Institutional-grade secure asset storage with MPC technology and multi-sig governance.",
    features: ["FIPS 140-2 Level 3", "24/7 Monitoring", "Cold Storage"],
    color: "from-blue-500/20 to-cyan-500/10",
    icon: (
      <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    )
  },
  {
    title: "Cap Table Management",
    description: "Real-time tokenized ownership tracking and automated compliance for global stakeholders.",
    features: ["Automated Vesting", "Secondary Markets", "Tax Reporting"],
    color: "from-purple-500/20 to-pink-500/10",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  }
];

export default function Product() {
  return (
    <section id="product" className="py-20">
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
          Core Modules
        </span>
        <h2 className="text-4xl md:text-5xl font-bold">Comprehensive Solutions</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {products.map((product, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`group relative p-8 rounded-3xl border border-white/5 bg-gradient-to-br ${product.color} overflow-hidden`}
          >
            {/* Minimal UI Visual Element */}
            <div className="mb-8 flex justify-between items-start">
              <div className="p-3 rounded-xl glass border-white/10">
                {product.icon}
              </div>
              <div className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-blue-400/50 transition-colors" />
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                {product.description}
              </p>
              
              <ul className="space-y-3">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="mt-10 flex items-center gap-2 text-sm font-semibold group-hover:gap-4 transition-all">
                Explore Module <span className="text-blue-500">→</span>
              </button>
            </div>

            {/* Decorative background glow */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}