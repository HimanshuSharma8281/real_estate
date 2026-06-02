"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function PropertyShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section 
      ref={sectionRef} 
      className="relative h-[120vh] w-full overflow-hidden bg-brand-dark flex items-center"
    >
      {/* Immersive Parallax Background */}
      <motion.div 
        style={{ y: imageY }}
        className="absolute inset-0 z-0 h-[140vh] -top-[20vh] w-full"
      >
        <div className="absolute inset-0 bg-brand-dark/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop"
          alt="Architectural Masterpiece"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Floating Glass Panel */}
      <div className="container mx-auto px-6 md:px-12 relative z-20 flex justify-end">
        <motion.div 
          style={{ y: panelY }}
          className="glass-dark max-w-xl p-10 md:p-16 relative overflow-hidden"
        >
          {/* Subtle animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-50" />
          
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-brand-gold uppercase tracking-[0.4em] text-xs font-light mb-6">
                Featured Masterpiece
              </h4>
              <h2 className="text-4xl md:text-5xl font-display font-light text-white leading-tight mb-6">
                The Obsidian <br />
                <span className="italic">Residence</span>
              </h2>
              <p className="text-white/70 font-light text-lg mb-10 leading-relaxed text-balance">
                A triumph of modern engineering. Floor-to-ceiling glass walls seamlessly merge the expansive interiors with the breathtaking rugged coastline, creating a living experience that transcends boundaries.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 mb-12 border-t border-white/10 pt-8">
                <div>
                  <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Architecture</span>
                  <span className="text-white font-light text-lg">Studio Aether</span>
                </div>
                <div>
                  <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Location</span>
                  <span className="text-white font-light text-lg">Malibu Cliffs</span>
                </div>
              </div>

              <button className="group flex items-center justify-between w-full px-8 py-5 border border-white/20 hover:bg-white hover:text-brand-dark transition-all duration-500">
                <span className="uppercase tracking-[0.2em] text-sm font-light">Explore Property</span>
                <ArrowUpRight className="group-hover:rotate-45 transition-transform duration-500" strokeWidth={1} />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
