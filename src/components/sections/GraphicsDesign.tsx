"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Palette, ExternalLink, Maximize2 } from "lucide-react";

const graphicsItems = [
  {
    id: 1,
    title: "Ganesh Chaturthi",
    category: "Festive Poster",
    image: "/graphics/ganesh-chaturthi.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 2,
    title: "Agnito Poster",
    category: "Event Branding",
    image: "/graphics/agnito-poster.jpg",
    span: "col-span-1 row-span-1 lg:row-span-2",
  },
  {
    id: 3,
    title: "Banna Chips",
    category: "Packaging Design",
    image: "/graphics/banna-chips.png",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    title: "Coffee House",
    category: "Brand Identity",
    image: "/graphics/coffee-house.png",
    span: "col-span-1 row-span-1 lg:col-span-2",
  },
  {
    id: 5,
    title: "Gozy Logo",
    category: "Logo Design",
    image: "/graphics/gozy-logo.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 6,
    title: "Puregrape",
    category: "Product Branding",
    image: "/graphics/puregrape.png",
    span: "col-span-1 row-span-1",
  },
  {
    id: 7,
    title: "Creative Poster",
    category: "Visual Design",
    image: "/graphics/poster.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 8,
    title: "Graphics Design 2",
    category: "Digital Art",
    image: "/graphics/graphics-design-2.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 9,
    title: "Chips Branding",
    category: "Packaging Design",
    image: "/graphics/chips.jpg",
    span: "col-span-1 row-span-1",
  },
];

export const GraphicsDesign = () => {
  return (
    <section id="graphics" className="py-32 relative overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-violet-500/5 blur-[150px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-bold text-accent uppercase tracking-[0.3em] flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-accent inline-block" />
            Visual Workspace
          </p>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <h2 className="text-4xl md:text-6xl font-black text-heading leading-[1.1] tracking-tight">
              Graphics <span className="text-accent italic">Design.</span>
            </h2>
            <p className="text-foreground/40 max-w-sm text-sm leading-relaxed md:text-right">
              A collection of visual stories, brand identities, and packaging designs crafted with precision and creativity.
            </p>
          </div>
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[300px] gap-6">
          {graphicsItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl bg-section-bg border border-border/50 hover:border-accent/40 transition-all duration-500 ${item.span}`}
            >
              {/* Image Container */}
              <div className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <motion.div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-accent uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                </motion.div>

                {/* Interaction icons */}
                <div className="mt-4 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-colors duration-300 cursor-pointer">
                    <Maximize2 size={18} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-colors duration-300 cursor-pointer">
                    <ExternalLink size={18} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col items-center justify-center text-center py-12 border-t border-border/20"
        >
          <div className="flex items-center gap-4 text-foreground/30 mb-6">
            <Palette size={20} />
            <span className="text-sm font-medium tracking-widest uppercase">Brand Identity • Packaging • Print</span>
          </div>
          <p className="text-foreground/45 text-sm max-w-lg leading-relaxed">
            Interested in digital design or branding projects? 
            Let&apos;s collaborate to build something visually stunning together.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
