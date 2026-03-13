"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Research & Planning",
    description: "Understanding requirements, analyzing competitors to lay a strong foundation.",
    number: "01",
  },
  {
    title: "Design & Development",
    description: "Prototyping intuitive interfaces and writing clean, scalable code.",
    number: "02",
  },
  {
    title: "Launch & Iterate",
    description: "Testing rigorously, deploying to production, and refining.",
    number: "03",
  },
];

export const Process = () => {
  return (
    <section className="py-24 relative bg-background border-b border-border/30">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        <div className="flex flex-col md:flex-row justify-between mb-24 gap-8">
           <h2 className="text-xs font-bold text-accent uppercase tracking-[0.2em] flex items-center gap-4">
            <span className="w-8 h-[2px] bg-accent"></span> WORKFLOW
          </h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-heading max-w-xl md:text-right leading-tight tracking-tight">
            My Development Work Process
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[4.5rem] left-[15%] right-[15%] h-px bg-border/50 -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col relative group"
            >
              <div className="text-[6rem] md:text-[8rem] font-black text-accent/20 leading-none mb-6 font-mono tracking-tighter transition-colors duration-500 group-hover:text-accent/40 -ml-2">
                {step.number}
              </div>
              
              <div className="border-l-2 border-accent pl-6 pt-2 pb-1 relative">
                {/* Dot on the line */}
                <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-accent" />
                
                <h3 className="text-xl md:text-2xl font-bold text-heading mb-4 leading-tight">{step.title}</h3>
                <p className="text-foreground/60 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
