"use client";

import { motion } from "framer-motion";
import NextImage from "next/image";

const experiences = [
  {
    role: "Graphics Designer Intern",
    company: "Adobe x GA Academy",
    date: "2023 - Present", // Adjust date as needed
    description: "Worked on real-world design problems, poster creation, branding assets, and multimedia creatives using Adobe tools.",
  },
  {
    role: "Student Placement Coordinator",
    company: "IIIT Sonepat",
    date: "2022 - Present", // Adjust date as needed
    description: "Managed placement workflows, recruiter communication, and created official design assets for campus announcements.",
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative bg-background border-b border-border/30">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        <div className="flex flex-col md:flex-row justify-between mb-16 gap-8">
           <h2 className="text-xs font-bold text-accent uppercase tracking-[0.2em] flex items-center gap-4">
            <span className="w-8 h-[2px] bg-accent"></span> EXPERTISE
          </h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-heading max-w-xl md:text-right leading-tight tracking-tight">
            End-to-End Web Development and Design
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 pt-8 border-t border-border/30">
          {/* Left Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 aspect-[4/3] bg-section-bg rounded-xl overflow-hidden relative shadow-2xl border border-border/50 group"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent mix-blend-overlay z-10" />
             <NextImage 
               src="/experience-shot.jpg" 
               alt="Workspace / Action Shot" 
               fill 
               className="object-cover transition-transform duration-700 group-hover:scale-105"
             />
          </motion.div>
          
          {/* Right List */}
          <div className="lg:w-1/2 flex flex-col justify-center">
             {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="border-b border-border/50 py-8 group cursor-pointer hover:border-accent transition-colors duration-300"
                >
                   <div className="flex justify-between items-center mb-3">
                      <h4 className="text-xl md:text-2xl font-bold text-heading group-hover:text-accent transition-colors">{exp.role}</h4>
                      <span className="text-accent text-2xl font-light transform group-hover:rotate-90 transition-transform duration-300">+</span >
                   </div>
                   <div className="flex justify-between items-center mb-6">
                     <span className="text-accent uppercase tracking-widest text-[#E8C89A] font-medium text-sm">{exp.company}</span>
                     <span className="text-foreground/50 uppercase tracking-widest text-xs font-bold">{exp.date}</span>
                   </div>
                   <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                     {exp.description}
                   </p>
                </motion.div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};
