"use client";
import { motion, Variants } from "framer-motion";

export default function Hero() {
  // Explicitly typing these as 'Variants' resolves the easing and index signature errors
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.2, 
        delayChildren: 0.3 
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut" // This will no longer throw an error
      } 
    }
  };

  return (
    <section className="h-screen w-full flex flex-col items-center justify-center text-center mesh-gradient relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 px-4"
      >
        <motion.h1 
          variants={itemVariants}
          className="text-6xl md:text-8xl font-bold tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
        >
          Bridging TradFi <br /> to DeFi
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
        >
          Standardizing tokenization. Unlocking real utility. Build institutional-grade 
          finance infrastructure with our advanced engine.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10 flex gap-4 justify-center">
          <button className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Get Started
          </button>
          <button className="px-8 py-3 rounded-full glass font-semibold hover:bg-white/10 transition-all">
            Learn More
          </button>
        </motion.div>
      </motion.div>

      {/* Visual glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}