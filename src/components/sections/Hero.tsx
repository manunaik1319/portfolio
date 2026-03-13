"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const roles = ["Full Stack Developer", "Product Designer", "AI Enthusiast", "Creative Technologist"];

export const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="min-h-screen relative pt-32 pb-20 overflow-hidden flex flex-col items-center justify-start section-bg border-b border-border/30"
    >
      {/* ── Animated Background Orbs ── */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-violet-500/4 rounded-full blur-[140px] pointer-events-none"
      />

      {/* ── Floating particles ── */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-accent/30 pointer-events-none"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i * 0.8,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* ── Huge Title (parallax) ── */}
      <motion.div
        style={{ y: titleY, opacity }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full relative z-10 flex justify-center mt-12 md:mt-20 px-4"
      >
        <h1 className="text-[clamp(2.5rem,10vw,10rem)] leading-[0.9] font-black text-heading text-center tracking-tighter uppercase">
          BHUKYA MANOHAR
        </h1>
      </motion.div>

      {/* ── Center: Image + Flanking Text ── */}
      <div className="w-full max-w-7xl mx-auto px-6 mt-12 sm:mt-[-5vw] relative z-20 flex flex-col md:flex-row justify-between items-center md:items-end gap-8 md:gap-4">

        {/* Left text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="order-2 md:order-1 max-w-xs text-foreground/60 text-xs sm:text-sm uppercase tracking-[0.2em] leading-loose text-center md:text-left pb-0 md:pb-12"
        >
          Computer Science Engineer<br />
          <motion.span
            key={roleIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="text-accent font-bold inline-block"
          >
            {roles[roleIndex].split(" ")[0]} {roles[roleIndex].split(" ")[1]}
          </motion.span>
        </motion.div>

        {/* Profile image — floating */}
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="order-1 md:order-2 relative mx-auto"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 h-80 md:w-[350px] md:h-[450px] relative rounded-t-full overflow-hidden z-20 shadow-2xl shadow-black/60"
          >
            {/* Glow ring */}
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-1 rounded-t-full bg-gradient-to-b from-accent/30 to-transparent blur-md z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-accent/20 to-transparent mix-blend-overlay z-10" />
            <Image
              src="/profile.jpeg"
              alt="Bhukya Manohar"
              fill
              className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700 relative z-5"
              priority
            />
          </motion.div>

          {/* Floating badge — Available */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.5, type: "spring", stiffness: 200 }}
            className="absolute -right-4 top-16 md:top-20 z-30 bg-background/90 backdrop-blur-md border border-border/60 rounded-2xl px-4 py-3 shadow-xl"
          >
            <div className="flex items-center gap-2">
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-emerald-400 inline-block"
              />
              <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/70">
                Available
              </span>
            </div>
          </motion.div>

          {/* Floating badge — India */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.5, type: "spring", stiffness: 200 }}
            className="absolute -left-6 bottom-20 z-30 bg-background/90 backdrop-blur-md border border-border/60 rounded-2xl px-4 py-3 shadow-xl"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/60">📍 India</span>
          </motion.div>
        </motion.div>

        {/* Right text — cycling roles */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="order-3 max-w-xs text-foreground/60 text-xs sm:text-sm tracking-[0.2em] uppercase leading-loose text-center md:text-right pb-0 md:pb-12"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-accent font-bold block"
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
          Based in India
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <motion.span
          className="text-[9px] uppercase tracking-[0.3em] text-foreground/30 font-bold"
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-accent/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};
