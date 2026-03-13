"use client";

import { motion, Variants } from "framer-motion";
import NextImage from "next/image";
import { Button } from "../ui/Button";

const stats = [
  { label: "Projects Completed", value: "20+" },
  { label: "AI Tools Analyzed", value: "1.5k" },
  { label: "Client Satisfaction", value: "100%" },
];

const metaRows = [
  { label: "Education", value: "IIIT Sonepat", sub: "CSE" },
  { label: "Experience", value: "Adobe", sub: "Intern" },
  { label: "Focus", value: "Full-Stack", sub: "Engineering" },
];

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: (i: number) => ({
    scaleX: 1,
    transition: { duration: 0.5, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as any },
  }),
};

const rowVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: 0.2 + i * 0.1 },
  }),
};

export const About = () => {
  return (
    <section id="about" className="py-24 relative bg-background border-b border-border/30 overflow-hidden">

      {/* Background glow */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/4 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">

        {/* Top Content Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">

          {/* Title Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/4"
          >
            <h2 className="text-xs font-bold text-accent uppercase tracking-[0.2em] mb-4 flex items-center gap-4">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ originX: 0 }}
                className="w-8 h-[2px] bg-accent inline-block"
              />
              ABOUT
            </h2>
            <div className="mt-8 relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-border/50 group">
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent z-10" />
              <NextImage 
                src="/profile.jpeg" 
                alt="Profile" 
                fill 
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Meta Info rows — animated */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:w-1/4 flex flex-col gap-6 text-xs sm:text-sm text-foreground/80 uppercase tracking-widest w-full border-t lg:border-t-0 border-border pt-6 lg:pt-0"
          >
            {metaRows.map((row, i) => (
              <motion.div
                key={row.label}
                custom={i}
                variants={rowVariants}
                className="relative flex justify-between pb-3 overflow-hidden"
              >
                <span>{row.label}</span>
                <span className="text-accent text-right">{row.value}<br />{row.sub}</span>
                {/* animated underline */}
                <motion.div
                  custom={i}
                  variants={lineVariants as any}
                  style={{ originX: 0 }}
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-border/50"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Right Column: Paragraph */}
          <div className="lg:w-2/4 pt-6 lg:pt-0">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-heading mb-8 leading-[1.3] tracking-tight"
            >
              I build scalable digital products combining{" "}
              <motion.span
                initial={{ color: "var(--foreground)" }}
                whileInView={{ color: "var(--accent)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                engineering, research,
              </motion.span>{" "}
              and creative design.
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-foreground/60 leading-relaxed mb-8 flex flex-col gap-4 text-sm sm:text-base"
            >
              <p>
                I am a Computer Science student at IIIT Sonepat focused on building scalable digital products and exploring artificial intelligence. My work blends full-stack development, research thinking, and creative design to build impactful technology.
              </p>
              <p>
                From analyzing thousands of AI tools to designing conversion-focused interfaces, I approach problem-solving from both technical and user-centric perspectives.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <Button 
                href="/Bhukya_Manohar_ATS_Resume.pdf" 
                download="Bhukya_Manohar_ATS_Resume.pdf"
                className="rounded-full px-8 uppercase tracking-widest text-xs font-bold"
              >
                Download Resume
              </Button>
            </motion.div>
          </div>
        </div>

        {/* ── Stats Section ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-8 mt-32 pt-16 border-t border-border/30">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -6 }}
              className="flex flex-col sm:flex-row items-start sm:items-end gap-2 sm:gap-4 cursor-default"
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.15 + index * 0.12 }}
                className="text-6xl md:text-8xl lg:text-[7rem] font-black text-heading leading-none tracking-tighter"
              >
                {stat.value}
              </motion.span>
              <span className="text-xs sm:text-sm text-accent uppercase tracking-widest mb-2 font-bold max-w-[100px] leading-tight">
                {stat.label.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.25 + index * 0.12 + i * 0.06 }}
                    className="block"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
