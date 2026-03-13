"use client";

import { motion } from "framer-motion";
import { Code2, Brain, Palette, Database, GitBranch, Camera } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Programming",
    color: "from-[#FF2D55]/10 to-transparent",
    borderAccent: "group-hover:border-[#FF2D55]/40",
    skills: ["C", "C++", "JavaScript", "HTML", "CSS", "DSA", "DBMS"],
  },
  {
    icon: Brain,
    title: "AI & Research",
    color: "from-[#E8C89A]/10 to-transparent",
    borderAccent: "group-hover:border-[#E8C89A]/40",
    skills: ["Artificial Intelligence", "Data Analysis", "Research", "Prompt Engineering", "AI Tools"],
  },
  {
    icon: Database,
    title: "Databases & Data",
    color: "from-[#FF2D55]/10 to-transparent",
    borderAccent: "group-hover:border-[#FF2D55]/40",
    skills: ["MySQL", "JSON"],
  },
  {
    icon: GitBranch,
    title: "Tools & Deployment",
    color: "from-[#E8C89A]/10 to-transparent",
    borderAccent: "group-hover:border-[#E8C89A]/40",
    skills: ["Git", "GitHub", "Vercel", "Netlify", "VS Code"],
  },
  {
    icon: Palette,
    title: "Design",
    color: "from-[#FF2D55]/10 to-transparent",
    borderAccent: "group-hover:border-[#FF2D55]/40",
    skills: ["Adobe Photoshop", "Adobe Illustrator", "Adobe Express", "Canva"],
  },
  {
    icon: Camera,
    title: "Creative Media",
    color: "from-[#E8C89A]/10 to-transparent",
    borderAccent: "group-hover:border-[#E8C89A]/40",
    skills: ["Photography", "Photo Editing", "Video Editing"],
  },
];

const quickSkills = [
  "C", "C++", "JavaScript", "HTML", "CSS", "DSA", "DBMS",
  "MySQL", "JSON", "Git", "GitHub", "Vercel", "Netlify", "VS Code",
  "AI", "Data Analysis", "Research", "Prompt Engineering", "AI Tools",
  "Adobe Photoshop", "Adobe Illustrator", "Adobe Express", "Canva",
  "Photography", "Photo Editing", "Video Editing",
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const chipVariants = {
  hidden: { opacity: 0, scale: 0.75, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 20, delay: i * 0.035 },
  }),
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 lg:py-32 relative bg-section-bg/30 border-b border-border/30 overflow-hidden">

      {/* Animated background blob */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8"
        >
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xs font-bold text-accent uppercase tracking-[0.2em] flex items-center gap-4 mb-4"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{ originX: 0 }}
                className="w-8 h-[2px] bg-accent inline-block"
              />
              EXPERTISE
            </motion.h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-heading leading-tight tracking-tight">
              Technical{" "}
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-accent italic"
              >
                Skills
              </motion.span>
            </h3>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-foreground/60 max-w-xs text-sm md:text-base leading-relaxed md:text-right"
          >
            A comprehensive toolkit for full-stack development, AI, and design.
          </motion.p>
        </motion.div>

        {/* ── Quick Skills Chips (spring stagger) ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-wrap gap-2 mb-16 pb-14 border-b border-border/30"
        >
          {quickSkills.map((skill, i) => (
            <motion.span
              key={skill}
              custom={i}
              variants={chipVariants as any}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="text-xs sm:text-sm font-bold uppercase tracking-wider px-4 py-2 rounded-full border border-border text-foreground/70 bg-background hover:border-accent hover:text-accent hover:bg-accent/5 transition-colors duration-250 cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>

        {/* ── Skills Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              custom={i}
              variants={cardVariants as any}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className={`group relative bg-background border border-border rounded-2xl p-7 transition-all duration-300 overflow-hidden ${category.borderAccent} hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)]`}
            >
              {/* Gradient blob */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0 }}
                whileHover={{ opacity: 1, scale: 1.1 }}
                transition={{ duration: 0.4 }}
                className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${category.color} rounded-full blur-2xl pointer-events-none`}
              />

              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                  className="w-10 h-10 rounded-xl bg-section-bg border border-border flex items-center justify-center text-accent group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300"
                >
                  <category.icon size={18} />
                </motion.div>
                <h4 className="text-lg font-bold text-heading group-hover:text-accent transition-colors duration-300">
                  {category.title}
                </h4>
              </div>

              {/* Skill chips in card */}
              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 + si * 0.05, duration: 0.35, type: "spring", stiffness: 260 }}
                    whileHover={{ scale: 1.06 }}
                    className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 bg-section-bg rounded-lg text-foreground/60 group-hover:text-foreground/80 border border-border/50 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Stats Bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-border/30"
        >
          {[
            { label: "Languages", value: "6+" },
            { label: "Design Tools", value: "4+" },
            { label: "Dev Tools", value: "5+" },
            { label: "Years Learning", value: "3+" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="text-center cursor-default"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, delay: 0.3 + i * 0.08 }}
                className="text-3xl md:text-4xl font-black text-heading mb-1"
              >
                {stat.value}
              </motion.div>
              <div className="text-xs text-accent uppercase tracking-widest font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
