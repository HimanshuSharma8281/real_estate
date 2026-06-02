"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const locations = [
  {
    id: "beverly-hills",
    name: "Beverly Hills",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2000&auto=format&fit=crop",
    properties: 42,
    description: "The pinnacle of Los Angeles luxury, featuring sprawling estates and unparalleled exclusivity."
  },
  {
    id: "monaco",
    name: "Monaco",
    image: "https://images.unsplash.com/photo-1559599540-1cbdf002d08a?q=80&w=2000&auto=format&fit=crop",
    properties: 18,
    description: "A playground for the global elite, offering stunning views of the Mediterranean Sea."
  },
  {
    id: "manhattan",
    name: "Manhattan",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop",
    properties: 65,
    description: "Iconic penthouses and sky-high luxury in the heart of the world's most dynamic city."
  },
  {
    id: "dubai",
    name: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2000&auto=format&fit=crop",
    properties: 84,
    description: "Architectural marvels and ultra-modern waterfront living in the pearl of the Emirates."
  }
];

export function Locations() {
  const [activeLocation, setActiveLocation] = useState(locations[0].id);
  const activeData = locations.find(l => l.id === activeLocation) || locations[0];

  return (
    <section className="py-32 bg-brand-dark relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-brand-gold mb-4 font-light flex items-center justify-center gap-2">
              <MapPin size={14} /> Global Presence
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-light text-white leading-tight">
              Curated in the World&apos;s Most
              <span className="italic text-white/60">
                Desirable Destinations
              </span>
            </h3>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 h-[600px]">
          {/* Location List */}
          <div className="lg:w-1/3 flex flex-col justify-center gap-2">
            {locations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveLocation(loc.id)}
                className={cn(
                  "text-left p-6 transition-all duration-500 border-l-2 relative overflow-hidden group",
                  activeLocation === loc.id
                    ? "border-brand-gold bg-white/5"
                    : "border-transparent hover:border-white/20 hover:bg-white/5"
                )}
              >
                <div className="relative z-10 flex justify-between items-center">
                  <h4 className={cn(
                    "text-2xl font-display font-light transition-colors duration-500",
                    activeLocation === loc.id ? "text-white" : "text-white/50 group-hover:text-white/80"
                  )}>
                    {loc.name}
                  </h4>
                  <span className="text-xs uppercase tracking-widest text-brand-gold">
                    {loc.properties} Listed
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Map/Image Display */}
          <div className="lg:w-2/3 h-full relative overflow-hidden bg-[#111]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLocation}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent z-10" />
                <img
                  src={activeData.image}
                  alt={activeData.name}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 z-20 flex flex-col justify-end p-10 md:p-16">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="max-w-xl"
                  >
                    <h3 className="text-4xl md:text-6xl font-display font-light text-white mb-4">
                      {activeData.name}
                    </h3>
                    <p className="text-white/70 font-light text-lg mb-8 leading-relaxed">
                      {activeData.description}
                    </p>
                    <button className="group flex items-center gap-4 text-white hover:text-brand-gold transition-colors duration-300">
                      <span className="uppercase tracking-[0.2em] text-sm font-light">Explore Region</span>
                      <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" strokeWidth={1} />
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
