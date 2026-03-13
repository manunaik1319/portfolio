"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, CheckCircle2, ArrowUpRight } from "lucide-react";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  features?: string[];
  role?: string;
  imageSrc: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  index: number;
  year?: string;
  category?: string;
}

export const ProjectCard = ({
  title,
  description,
  features,
  role,
  imageSrc,
  tags,
  githubUrl,
  liveUrl,
  index,
  year,
  category,
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative flex flex-col h-full"
    >
      {/* Card shell */}
      <div className="relative flex flex-col h-full bg-background border border-border/60 rounded-2xl overflow-hidden hover:border-accent/50 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,45,85,0.1)]">

        {/* ── SCREENSHOT AREA ── */}
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9" }}>

          {/* Browser chrome bar */}
          <div className="absolute top-0 left-0 right-0 z-10 h-8 bg-[#1a1a1a]/95 backdrop-blur-sm flex items-center px-3 gap-2 border-b border-white/5">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex-1 mx-3">
              <div className="h-4 bg-white/5 rounded-sm w-full max-w-[160px] mx-auto flex items-center justify-center">
                <span className="text-[9px] text-white/25 tracking-wide truncate px-2">
                  {liveUrl?.replace("https://", "") ?? title.toLowerCase() + ".app"}
                </span>
              </div>
            </div>
          </div>

          {/* Screenshot image */}
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={`${title} screenshot`}
              fill
              className="object-cover object-top pt-8 transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 pt-8 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-section-bg to-background">
              <span className="text-5xl font-black text-border/20 tracking-tighter uppercase group-hover:text-accent/20 transition-colors duration-500">
                {title.charAt(0)}
              </span>
              <span className="text-foreground/20 text-[10px] font-bold uppercase tracking-[0.3em]">
                Preview Unavailable
              </span>
            </div>
          )}

          {/* Bottom gradient fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent pointer-events-none" />

          {/* Hover overlay with quick-action buttons */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center gap-4 pointer-events-none group-hover:pointer-events-auto">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-accent text-white px-5 py-2.5 rounded-full hover:bg-accent/80 transition-colors duration-200 shadow-lg shadow-accent/20"
              >
                <ExternalLink size={12} /> Live Demo
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-background border border-border text-foreground/80 px-5 py-2.5 rounded-full hover:border-accent/50 hover:text-accent transition-all duration-200"
              >
                <Github size={12} /> Source
              </a>
            )}
          </div>

          {/* Category badge */}
          {category && (
            <div className="absolute top-10 left-4 z-10">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 bg-accent/15 backdrop-blur-sm border border-accent/30 rounded-full text-accent">
                {category}
              </span>
            </div>
          )}

          {/* Year badge */}
          {year && (
            <div className="absolute top-10 right-4 z-10">
              <span className="text-[9px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 bg-background/70 backdrop-blur-sm border border-border/50 rounded-full text-foreground/50">
                {year}
              </span>
            </div>
          )}
        </div>

        {/* ── CONTENT AREA ── */}
        <div className="flex flex-col flex-grow p-6 pt-5">

          {/* Role pill */}
          {role && (
            <p className="text-[10px] font-bold text-accent/70 uppercase tracking-[0.18em] mb-3 flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-accent/60 inline-block" />
              {role}
            </p>
          )}

          {/* Title + icon link */}
          <div className="flex justify-between items-start gap-2 mb-3">
            <h3 className="text-xl md:text-2xl font-black text-heading group-hover:text-accent transition-colors duration-300 leading-snug tracking-tight">
              {title}
            </h3>
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${title}`}
                className="w-8 h-8 flex-shrink-0 rounded-full bg-section-bg border border-border flex items-center justify-center text-foreground/40 hover:bg-accent hover:border-accent hover:text-white transition-all duration-300 mt-0.5"
              >
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>

          {/* Description */}
          <p className="text-foreground/55 text-sm leading-relaxed mb-5">
            {description}
          </p>

          {/* Features list */}
          {features && features.length > 0 && (
            <ul className="grid grid-cols-1 gap-2 mb-5">
              {features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-xs text-foreground/50"
                >
                  <CheckCircle2
                    size={11}
                    className="text-accent flex-shrink-0 mt-0.5"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Spacer */}
          <div className="flex-grow" />

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/40">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-bold uppercase tracking-widest text-foreground/45 border border-border/50 bg-section-bg/80 px-2.5 py-1 rounded-md hover:text-accent hover:border-accent/30 transition-colors duration-200 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle glow on hover (outside element so it doesn't clip) */}
      <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-accent/5 via-transparent to-accent/5 blur-xl -z-10" />
    </motion.div>
  );
};
