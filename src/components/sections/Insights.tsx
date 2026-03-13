"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import NextImage from "next/image";

const articles = [
  {
    category: "AI",
    title: "The Future of AI Tools Integration",
    date: "March 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },
  {
    category: "Web Development",
    title: "Optimizing Performance in Next.js 14",
    date: "February 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
  },
  {
    category: "Design Thinking",
    title: "Why Developer Experience Matters",
    date: "December 2023",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563cc4c?auto=format&fit=crop&q=80&w=800",
  },
];

export const Insights = () => {
  return (
    <section id="insights" className="py-24 relative bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        <div className="flex flex-col md:flex-row justify-between mb-16 gap-8">
           <h2 className="text-xs font-bold text-accent uppercase tracking-[0.2em] flex items-center gap-4">
            <span className="w-8 h-[2px] bg-accent"></span> BLOG
          </h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-heading max-w-sm md:text-right leading-tight tracking-tight">
            Developer Insights & Ideas
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {articles.map((article, index) => (
            <motion.a
              key={article.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col h-full"
            >
              <div className="w-full aspect-video bg-section-bg rounded-xl mb-6 border border-border/50 flex items-center justify-center overflow-hidden relative">
                 <NextImage 
                   src={article.image} 
                   alt={article.title}
                   fill
                   className="object-cover transition-transform duration-500 group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-500" />
              </div>
              
              <div className="flex items-center gap-4 mb-3 text-xs font-bold uppercase tracking-widest">
                <span className="text-accent">{article.category}</span>
                <span className="text-foreground/40">{article.date}</span>
              </div>
              
              <h3 className="text-xl md:text-2xl font-bold text-heading mb-4 group-hover:text-accent transition-colors leading-snug">
                {article.title}
              </h3>
              
              <div className="mt-auto pt-4 flex items-center justify-between text-sm text-foreground/60 group-hover:text-foreground transition-colors border-b border-border/50 pb-2">
                <span className="uppercase tracking-widest text-xs">{article.readTime}</span>
                <ArrowRight size={16} className="transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-accent" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
