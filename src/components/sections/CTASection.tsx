"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background">
      {/* Background glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/20 blur-[150px] pointer-events-none rounded-full" />
      
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
           className="flex flex-col items-center justify-center p-4 md:p-12"
        >
          <h2 className="text-4xl sm:text-6xl md:text-[6rem] lg:text-[7rem] font-black text-heading leading-[1] md:leading-[0.9] tracking-tighter uppercase max-w-5xl mx-auto mb-16">
            READY TO TAKE YOUR IDEA TO
            <br className="hidden md:block"/>
            <span className="inline-block relative my-4 md:my-0">
               <span className="absolute inset-0 bg-accent rounded-full blur-xl opacity-30"></span>
               <span className="relative text-background bg-accent px-6 py-2 rounded-full inline-flex md:mx-4 align-middle transform -rotate-3 leading-none italic">
                 THE NEXT
               </span>
            </span>
            <br className="md:hidden"/>
            LEVEL?
          </h2>
          
          <a href="mailto:bhukyamanohar18@gmail.com" className="group relative inline-flex items-center justify-center gap-4 text-xs md:text-sm font-bold uppercase tracking-widest text-heading mt-8">
            <span className="border-b-2 border-accent pb-1 group-hover:text-accent transition-colors">Start a Project</span>
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all duration-300">
               <ArrowRight size={20} className="text-accent group-hover:text-white transition-colors" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
