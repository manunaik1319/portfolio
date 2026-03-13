"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Github, ExternalLink, ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Meethire",
    tagline: "Modern Hiring & Networking Platform",
    description:
      "A professional hiring platform that connects talented individuals with top companies. Built with a focus on clean UX, smart candidate profiles, and frictionless recruiter-candidate communication at scale.",
    features: [
      "Smart candidate profile matching",
      "Recruiter discovery dashboard",
      "Real-time messaging & notifications",
      "Scalable multi-tenant architecture",
    ],
    role: "Full Stack Developer & Product Designer",
    imageSrc: "/meethire.png",
    tags: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/manunaik1319",
    liveUrl: "https://meethire.in",
    year: "2024",
    category: "Platform",
    featured: true,
    accentColor: "from-violet-500/20 to-blue-500/10",
  },
  {
    id: 2,
    title: "Bilto",
    tagline: "Hospital Billing & Inventory Management",
    description:
      "A comprehensive digital solution for medical billing and facility inventory. Streamlines patient invoicing, medicines tracking, and financial reporting for healthcare providers.",
    features: [
      "Automated medical invoicing",
      "Real-time inventory tracking",
      "Financial auditing & analytics",
      "Patient record integration",
    ],
    role: "Frontend Developer & UI Designer",
    imageSrc: "/bilto.png",
    tags: ["Next.js", "React", "Tailwind CSS", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/manunaik1319/bilto",
    liveUrl: "https://example.com",
    year: "2024",
    category: "Software",
    featured: false,
    accentColor: "from-emerald-500/20 to-teal-500/10",
  },
];

// ── Spotlight Card (large, first project) ──────────────────────────────────
const SpotlightCard = ({ project }: { project: typeof projects[0] }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    className="group relative lg:col-span-2 rounded-3xl overflow-hidden bg-background border border-border/60 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
  >
    <div className="grid lg:grid-cols-2 h-full min-h-[500px]">
      {/* Left: Screenshot */}
      <div className="relative overflow-hidden">
        {/* Browser chrome */}
        <div className="absolute top-0 left-0 right-0 z-20 h-9 bg-[#141414]/95 flex items-center px-4 gap-2 border-b border-white/5">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 mx-4">
            <div className="h-5 bg-white/5 rounded w-3/4 mx-auto flex items-center justify-center px-2">
              <span className="text-[10px] text-white/20 tracking-wide truncate">
                {project.liveUrl?.replace("https://", "") ?? project.title.toLowerCase() + ".app"}
              </span>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative w-full h-full min-h-[300px] lg:min-h-0">
          <Image
            src={project.imageSrc}
            alt={project.title}
            fill
            className="object-cover object-top pt-9 transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background/80 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent lg:hidden" />
        </div>

        {/* Featured badge */}
        <div className="absolute top-12 left-4 z-10 flex items-center gap-1.5 bg-accent/10 border border-accent/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <Star size={10} className="text-accent fill-accent" />
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">Featured</span>
        </div>
      </div>

      {/* Right: Content */}
      <div className="flex flex-col justify-center p-8 lg:p-10">
        <div className="mb-2 flex items-center gap-3">
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-accent/70 border border-accent/20 bg-accent/5 px-2.5 py-1 rounded-full">
            {project.category}
          </span>
          <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-foreground/30">
            {project.year}
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-black text-heading leading-tight tracking-tight mb-1 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-accent/70 text-sm font-semibold mb-4 tracking-wide">
          {project.tagline}
        </p>

        <p className="text-foreground/55 text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        <ul className="grid grid-cols-1 gap-2 mb-7">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-xs text-foreground/50">
              <CheckCircle2 size={12} className="text-accent flex-shrink-0 mt-0.5" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-7 pb-6 border-b border-border/40">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-bold uppercase tracking-widest text-foreground/40 border border-border/50 bg-section-bg px-2.5 py-1 rounded-md hover:text-accent hover:border-accent/30 transition-colors duration-200 cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-accent text-white px-5 py-2.5 rounded-full hover:bg-accent/85 transition-colors duration-200 shadow-lg shadow-accent/20"
            >
              <ExternalLink size={12} /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest border border-border text-foreground/60 px-5 py-2.5 rounded-full hover:border-accent/50 hover:text-accent transition-all duration-200"
            >
              <Github size={12} /> Source
            </a>
          )}
        </div>
      </div>
    </div>
  </motion.div>
);

// ── Regular Card ───────────────────────────────────────────────────────────
const RegularCard = ({ project, index }: { project: typeof projects[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
    className="group relative flex flex-col rounded-3xl overflow-hidden bg-background border border-border/60 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
  >
    {/* Screenshot */}
    <div className="relative w-full overflow-hidden flex-shrink-0" style={{ aspectRatio: "16/9" }}>
      {/* Browser bar */}
      <div className="absolute top-0 left-0 right-0 z-20 h-8 bg-[#141414]/95 flex items-center px-3 gap-2 border-b border-white/5">
        <div className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
          <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
          <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 mx-3">
          <div className="h-4 bg-white/5 rounded-sm w-full max-w-[140px] mx-auto flex items-center justify-center px-2">
            <span className="text-[9px] text-white/20 truncate">
              {project.title.toLowerCase()}.app
            </span>
          </div>
        </div>
      </div>

      <Image
        src={project.imageSrc}
        alt={project.title}
        fill
        className="object-cover object-top pt-8 transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 1024px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent pointer-events-none" />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-background/85 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center gap-3 pointer-events-none group-hover:pointer-events-auto">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest bg-accent text-white px-4 py-2 rounded-full hover:bg-accent/80 transition-colors shadow-lg shadow-accent/20"
          >
            <ExternalLink size={11} /> Demo
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest bg-background border border-border text-foreground/70 px-4 py-2 rounded-full hover:border-accent/50 hover:text-accent transition-all"
          >
            <Github size={11} /> Source
          </a>
        )}
      </div>

      {/* Badges */}
      <div className="absolute top-10 left-3 z-10">
        <span className="text-[9px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 bg-accent/10 border border-accent/25 backdrop-blur-sm rounded-full text-accent">
          {project.category}
        </span>
      </div>
      <div className="absolute top-10 right-3 z-10">
        <span className="text-[9px] font-bold px-2.5 py-1 bg-background/70 border border-border/50 backdrop-blur-sm rounded-full text-foreground/40">
          {project.year}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="flex flex-col flex-grow p-6">
      <p className="text-[10px] font-bold text-accent/60 uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
        <span className="w-1 h-1 rounded-full bg-accent/50 inline-block" />
        {project.role}
      </p>

      <div className="flex justify-between items-start gap-2 mb-3">
        <h3 className="text-xl md:text-2xl font-black text-heading group-hover:text-accent transition-colors duration-300 leading-snug tracking-tight">
          {project.title}
        </h3>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 flex-shrink-0 rounded-full bg-section-bg border border-border flex items-center justify-center text-foreground/40 hover:bg-accent hover:border-accent hover:text-white transition-all duration-300"
          >
            <ArrowUpRight size={13} />
          </a>
        )}
      </div>

      <p className="text-foreground/50 text-sm leading-relaxed mb-5">
        {project.description}
      </p>

      <ul className="grid grid-cols-1 gap-1.5 mb-5">
        {project.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-xs text-foreground/45">
            <CheckCircle2 size={11} className="text-accent flex-shrink-0 mt-0.5" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="flex-grow" />

      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/40">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[9px] font-bold uppercase tracking-widest text-foreground/40 border border-border/50 bg-section-bg/80 px-2.5 py-1 rounded-md hover:text-accent hover:border-accent/30 transition-colors cursor-default"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

// ── Projects Section ───────────────────────────────────────────────────────
export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Platform", "E-Commerce", "Startup"];

  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);
  const displayRest =
    activeFilter === "All" ? rest : rest.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-accent/4 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-500/3 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-10">
            <div>
              <p className="text-xs font-bold text-accent uppercase tracking-[0.28em] flex items-center gap-3 mb-5">
                <span className="w-6 h-[2px] bg-accent inline-block" />
                Portfolio
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-[3.75rem] font-black text-heading leading-[1.05] tracking-tight">
                Featured{" "}
                <span className="italic font-black text-accent">Projects</span>
              </h2>
            </div>
            <p className="text-foreground/45 max-w-xs text-sm leading-relaxed md:text-right">
              Hand-picked projects that showcase my approach to{" "}
              <span className="text-foreground/75">design, engineering</span> &{" "}
              <span className="text-foreground/75">product thinking.</span>
            </p>
          </div>

          {/* Stats + Filters bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-8 border-t border-border/30">
            {/* Stats */}
            <div className="flex items-center gap-8 sm:gap-10">
              {[
                { v: "10+", l: "Projects" },
                { v: "3", l: "Featured" },
                { v: "100%", l: "Satisfaction" },
              ].map(({ v, l }) => (
                <div key={l} className="flex flex-col">
                  <span className="text-2xl font-black text-heading leading-none">{v}</span>
                  <span className="text-[10px] uppercase tracking-widest text-foreground/35 font-bold mt-0.5">{l}</span>
                </div>
              ))}
            </div>
            {/* Filter chips */}
            <div className="flex items-center gap-2 flex-wrap">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                    activeFilter === f
                      ? "bg-accent border-accent text-white shadow-md shadow-accent/20"
                      : "border-border/40 text-foreground/40 hover:border-accent/40 hover:text-accent"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Spotlight + Grid Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-8">
          {/* Featured (spans 2 cols) */}
          <SpotlightCard project={featured} />

          {/* First secondary card (stacks in its own col) */}
          <AnimatePresence mode="popLayout">
            {displayRest[0] && (
              <RegularCard key={displayRest[0].id} project={displayRest[0]} index={0} />
            )}
          </AnimatePresence>
        </div>

        {/* Remaining cards */}
        <AnimatePresence mode="popLayout">
          {displayRest.length > 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {displayRest.slice(1).map((p, i) => (
                <RegularCard key={p.id} project={p} index={i + 1} />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-20 pt-16 border-t border-border/20"
        >
          <p className="text-foreground/30 text-xs uppercase tracking-widest mb-5 font-bold">
            Want to see more?
          </p>
          <a
            href="https://github.com/manunaik1319"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-foreground/50 border border-border/50 px-8 py-3.5 rounded-full hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};
