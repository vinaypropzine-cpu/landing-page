"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("success"), 1500);
  };

  return (
    <section className="relative bg-[#0a0a0a] border-t border-white/5 overflow-hidden">

      {/* 1. TOP TICKER: Inspired by the reference video "CREATE • COLLABORATE • INNOVATE" */}
      <div className="w-full border-b border-white/5 py-4 bg-white/[0.02] overflow-hidden flex whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-[10px] font-mono font-bold tracking-[0.5em] text-gray-600 uppercase">
              Build • Tokenize • Scale • Secure • Decentralize • Innovate •
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* 2. LEFT SIDE: Sticky Narrative (Style matched to Vision/Product) */}
          <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center py-20 lg:py-0">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.span variants={itemVariants} className="text-blue-500 text-xs font-bold tracking-[0.4em] uppercase">
                  Transmission_Protocol
                </motion.span>
                <motion.h2
                  variants={itemVariants}
                  className="text-6xl md:text-8xl font-bold tracking-tighter leading-none pb-4 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent"
                >
                  Let&apos;s discuss <br /> your infra.
                </motion.h2>
              </div>

              <motion.p variants={itemVariants} className="text-gray-500 text-xl max-w-md leading-relaxed">
                Ready to upgrade your financial stack? Our engineers are standing by
                to help you bridge institutional assets to the decentralized future.
              </motion.p>

              {/* Logic Metadata (Style from Engine section) */}
              <motion.div variants={itemVariants} className="pt-8 flex gap-10">
                <div className="space-y-1">
                  <p className="text-[10px] font-mono text-gray-700 uppercase tracking-widest">Global Support</p>
                  <p className="text-sm text-gray-400">Online 24/7</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-mono text-gray-700 uppercase tracking-widest">Encryption</p>
                  <p className="text-sm text-gray-400">AES-256 Enabled</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* 3. RIGHT SIDE: Technical Form (Glassmorphism Style) */}
          <div className="flex flex-col justify-center py-20 lg:py-40">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative glass p-10 md:p-16 rounded-[2.5rem] border border-white/10 bg-white/[0.01] backdrop-blur-3xl"
            >
              {/* Background Large ID 'C' (Style from Vision section) */}
              <span className="absolute -left-10 -top-10 text-[15rem] font-black text-white/[0.02] select-none italic pointer-events-none">
                C
              </span>

              {status === "success" ? (
                <div className="text-center py-20">
                  <h3 className="text-3xl font-bold text-blue-500 mb-4">Message Sent</h3>
                  <p className="text-gray-400 font-mono text-xs uppercase tracking-widest">Handshake Complete</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase ml-1">Full_Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full p-4 bg-white/[0.03] border-b border-white/10 focus:border-blue-500 transition-all outline-none text-white"
                        required
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase ml-1">Work_Email</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full p-4 bg-white/[0.03] border-b border-white/10 focus:border-blue-500 transition-all outline-none text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase ml-1">Service_Interest</label>
                    <select className="w-full p-4 bg-black border-b border-white/10 focus:border-blue-500 transition-all outline-none text-gray-400 appearance-none">
                      <option>Token Engine Deployment</option>
                      <option>Asset Lifecycle Management</option>
                      <option>Financial Engine Integration</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase ml-1">Message_Payload</label>
                    <textarea
                      rows={4}
                      placeholder="How can we help your institution?"
                      className="w-full p-4 bg-white/[0.03] border-b border-white/10 focus:border-blue-500 transition-all outline-none text-white resize-none"
                      required
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-5 bg-blue-600 text-white rounded-full font-bold tracking-[0.2em] uppercase hover:bg-blue-500 transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] group flex items-center justify-center gap-3"
                  >
                    {status === "sending" ? "Processing..." : "Submit_Inquiry"}
                    <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}