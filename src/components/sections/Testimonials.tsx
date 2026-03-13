"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Founder, TechStart",
    content: "Bhukya delivered an exceptional website that perfectly captured our brand's vision. His attention to detail and ability to blend design with scalable code is truly impressive.",
    image: "A"
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 relative bg-section-bg/30 border-b border-border/30">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        <div className="flex flex-col md:flex-row justify-between mb-16 gap-8 border-b border-border pb-8">
           <h2 className="text-xs font-bold text-accent uppercase tracking-[0.2em] flex items-center gap-4">
            <span className="w-8 h-[2px] bg-accent"></span> REVIEWS
          </h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-heading max-w-md md:text-right leading-tight tracking-tight">
            What Clients Say About Me
          </h3>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center"
        >
           {/* Big quote icon and text */}
           <div className="lg:w-2/3">
             <div className="text-[120px] text-accent/20 mb-[-60px] leading-none font-serif ml-[-10px]">"</div>
             <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-heading leading-tight md:leading-snug italic border-l-4 border-accent pl-8 py-2 md:py-4">
               {testimonials[0].content}
             </p>
           </div>
           
           {/* Client Avatar */}
           <div className="lg:w-1/3 flex flex-row lg:flex-col items-center lg:items-end justify-start lg:justify-end gap-6 text-left lg:text-right mt-8 lg:mt-0 w-full lg:border-l lg:border-border/50 lg:pl-12">
             <div className="w-20 h-20 bg-background rounded-full overflow-hidden border-2 border-accent/50 flex justify-center items-center font-bold text-2xl text-heading drop-shadow-[0_0_15px_rgba(255,45,85,0.3)]">
               {testimonials[0].image}
             </div>
             <div>
               <h4 className="font-bold text-heading text-xl mb-1">{testimonials[0].name}</h4>
               <p className="text-foreground/50 text-sm uppercase tracking-widest">{testimonials[0].role}</p>
             </div>
           </div>
        </motion.div>

      </div>
    </section>
  );
};
