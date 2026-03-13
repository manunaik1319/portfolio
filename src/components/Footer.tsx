"use client";

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/Button";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-section-bg border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12 flex-wrap">
          <div className="md:col-span-2">
            <Link href="/" className="text-3xl font-bold tracking-tighter text-heading mb-4 inline-block">
              BM<span className="text-accent">.</span>
            </Link>
            <p className="text-foreground/70 max-w-sm mb-6">
              Building scalable digital products combining engineering, research, and creative design.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/manunaik1319"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-accent hover:border-accent hover:shadow-[0_0_10px_rgba(255,45,85,0.3)] transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/bhukya-manohar1316/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-accent hover:border-accent hover:shadow-[0_0_10px_rgba(255,45,85,0.3)] transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:bhukyamanohar18@gmail.com"
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-accent hover:border-accent hover:shadow-[0_0_10px_rgba(255,45,85,0.3)] transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-heading mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#about" className="text-foreground/70 hover:text-accent transition-colors">About</Link></li>
              <li><Link href="#projects" className="text-foreground/70 hover:text-accent transition-colors">Projects</Link></li>
              <li><Link href="#experience" className="text-foreground/70 hover:text-accent transition-colors">Experience</Link></li>
              <li><Link href="#insights" className="text-foreground/70 hover:text-accent transition-colors">Insights</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-heading mb-4">Contact</h4>
            <ul className="space-y-2 text-foreground/70">
              <li>Bhukya Manohar</li>
              <li>IIIT Sonepat</li>
              <li>
                <a href="mailto:bhukyamanohar18@gmail.com" className="hover:text-accent transition-colors">bhukyamanohar18@gmail.com</a>
              </li>
              <li>9392619973</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/50 text-sm">
            © {new Date().getFullYear()} Bhukya Manohar. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center justify-center w-10 h-10 rounded bg-background border border-border text-foreground hover:text-accent hover:border-accent transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};
