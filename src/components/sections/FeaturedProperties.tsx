"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Bed, Bath, Square } from "lucide-react";
import { cn } from "@/lib/utils";

const filters = ["All", "Villas", "Penthouses", "Estates"];

const properties = [
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    price: "$28,500,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    type: "Villas",
    beds: 6,
    baths: 8,
    sqft: "12,400",
  },
  {
    id: 2,
    title: "Skyline Penthouse",
    location: "Manhattan, NY",
    price: "$42,000,000",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
    type: "Penthouses",
    beds: 4,
    baths: 5,
    sqft: "8,200",
  },
  {
    id: 3,
    title: "Azure Estate",
    location: "Monaco",
    price: "€35,000,000",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200&auto=format&fit=crop",
    type: "Estates",
    beds: 8,
    baths: 10,
    sqft: "15,000",
  },
];

function PropertyCard({ property }: { property: typeof properties[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y * -1}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full"
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className="relative w-full h-[480px] overflow-hidden cursor-pointer group transition-transform duration-200 ease-linear"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Image */}
        <img
          src={property.image}
          alt={property.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ transform: "translateZ(0px)" }}
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent opacity-90" />
        <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-500" />

        {/* Top row */}
        <div
          className="absolute top-6 left-6 right-6 flex justify-between items-start"
          style={{ transform: "translateZ(40px)" }}
        >
          <span className="px-3 py-1.5 text-xs font-light tracking-widest uppercase bg-white/10 backdrop-blur-md text-white border border-white/20">
            {property.type}
          </span>
          <span className="text-lg font-light text-white drop-shadow-lg">
            {property.price}
          </span>
        </div>

        {/* Bottom info */}
        <div
          className="absolute bottom-6 left-6 right-6"
          style={{ transform: "translateZ(60px)" }}
        >
          <h3 className="text-2xl font-display font-light text-white mb-1 group-hover:text-brand-gold transition-colors duration-300">
            {property.title}
          </h3>
          <div className="flex items-center text-white/70 font-light gap-2 mb-4">
            <MapPin size={14} strokeWidth={1.5} />
            <span className="text-sm tracking-wide">{property.location}</span>
          </div>
          <div className="h-[1px] w-full bg-white/20 mb-4" />
          <div className="flex items-center gap-6 text-white/70">
            <div className="flex items-center gap-1.5">
              <Bed size={14} strokeWidth={1} />
              <span className="text-xs">{property.beds}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath size={14} strokeWidth={1} />
              <span className="text-xs">{property.baths}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Square size={14} strokeWidth={1} />
              <span className="text-xs">{property.sqft} sqft</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedProperties() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProperties =
    activeFilter === "All"
      ? properties
      : properties.filter((p) => p.type === activeFilter);

  return (
    <section id="properties" className="py-32 bg-brand-dark relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-xs uppercase tracking-[0.3em] text-brand-gold mb-4 font-light">
              Exclusive Portfolio
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-light text-white leading-tight">
              Curated Masterpieces of <br />
              <span className="italic text-white/60">Modern Architecture</span>
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex gap-4 overflow-x-auto no-scrollbar pb-2"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-6 py-2 text-sm tracking-widest uppercase font-light transition-all duration-300 border-b border-transparent whitespace-nowrap",
                  activeFilter === filter
                    ? "text-brand-gold border-brand-gold"
                    : "text-white/50 hover:text-white"
                )}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 flex justify-center"
        >
          <button className="group flex items-center gap-4 text-white hover:text-brand-gold transition-colors duration-300">
            <span className="uppercase tracking-[0.2em] text-sm font-light">
              View Full Portfolio
            </span>
            <ArrowRight
              className="group-hover:translate-x-2 transition-transform duration-300"
              strokeWidth={1}
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
