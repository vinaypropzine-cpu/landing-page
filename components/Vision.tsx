"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const concepts = [
  {
    title: "Disintermediation",
    tag: "INFRASTRUCTURE",
    desc: "Removing middleman friction with smart contract automation. Building regulated rails for TradFi integration.",
    id: "01",
    accent: "bg-blue-500"
  },
  {
    title: "Diversification",
    tag: "ASSETS",
    desc: "Unlock liquidity in Real-World Assets (RWA). Tokenizing institutional debt and high-value property.",
    id: "02",
    accent: "bg-purple-500"
  },
  {
    title: "Democratization",
    tag: "ACCESS",
    desc: "Institutional-grade products for the global market. Transparency and logic-driven finance.",
    id: "03",
    accent: "bg-orange-500"
  }
];

export default function Vision() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    // Added offset for better scroll container detection
    offset: ["start start", "end end"]
  });

  // --- PHASE 1: THE VISION TITLE ---
  // Tightened fade-out so it clears the screen faster
  const titleOpacity = useTransform(scrollYProgress, [0, 0.08, 0.15], [0, 1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.08], [0.9, 1]);

  // --- PHASE 2: HORIZONTAL STAGE ---
  // We start the stage opacity immediately after the title clears (0.15) 
  // and hit full visibility quickly (0.20) to prevent the "blurring" look
  const stageOpacity = useTransform(scrollYProgress, [0.15, 0.20, 0.92, 0.98], [0, 1, 1, 0]);
  
  // We start the horizontal movement as soon as the stage is fully visible (0.20)
  const x = useTransform(scrollYProgress, [0.20, 0.88], ["0vw", "-200vw"]);

  return (
    <section ref={targetRef} className="relative h-[600vh] bg-[#0a0a0a]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        
        {/* CENTERED INTRO TITLE */}
        <motion.div 
          style={{ opacity: titleOpacity, scale: titleScale }}
          className="absolute inset-0 flex flex-col items-center justify-center z-50 pointer-events-none"
        >
          <span className="text-blue-500 text-xs font-bold tracking-[0.4em] uppercase mb-4">Our Philosophy</span>
          <h2 className="text-7xl md:text-[12rem] font-bold tracking-tighter">The Vision</h2>
        </motion.div>

        {/* HORIZONTAL STAGE */}
        <motion.div style={{ opacity: stageOpacity }} className="relative h-full w-full">
          <motion.div style={{ x }} className="flex h-full w-[300vw]">
            {concepts.map((concept, index) => (
              <div
                key={index}
                className="relative h-screen w-screen flex-shrink-0 flex items-center justify-center px-6 md:px-20"
              >
                {/* Large Background ID - Institutional Cyber Aesthetic */}
                <span className="absolute left-10 md:left-20 bottom-10 text-[15rem] md:text-[25rem] font-black text-white/[0.01] select-none italic">
                  {concept.id}
                </span>

                <div className="max-w-7xl w-full relative z-10">
                  <div className="space-y-10">
                    <div className="flex items-center gap-6">
                      <div className={`h-1 w-20 ${concept.accent} rounded-full shadow-[0_0_20px_rgba(255,255,255,0.1)]`} />
                      <span className="text-gray-500 font-bold tracking-[0.5em] text-[10px] md:text-sm uppercase">
                        {concept.tag}
                      </span>
                    </div>
                    <h3 className="text-7xl md:text-[11rem] font-bold tracking-tighter leading-[0.8] bg-gradient-to-b from-white to-gray-600 bg-clip-text text-transparent">
                      {concept.title}
                    </h3>
                    <p className="text-xl md:text-4xl text-gray-400 max-w-4xl leading-tight font-light">
                      {concept.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}