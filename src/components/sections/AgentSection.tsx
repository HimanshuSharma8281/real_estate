"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowRight } from "lucide-react";

const agents = [
  {
    name: "Alexander Vance",
    role: "Managing Partner",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    specialty: "Ultra-Prime Estates",
    deals: "120+ Transactions",
  },
  {
    name: "Sophia Laurent",
    role: "Director of International Sales",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    specialty: "European Penthouses",
    deals: "84+ Transactions",
  },
  {
    name: "Julian Thorne",
    role: "Lead Architectural Advisor",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
    specialty: "Modern Developments",
    deals: "96+ Transactions",
  },
];

function AgentCard({ agent, delay }: { agent: typeof agents[0]; delay: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 18;
    const y = (e.clientY - rect.top - rect.height / 2) / 18;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y * -1}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className="relative w-full h-[500px] overflow-hidden cursor-pointer group transition-transform duration-200 ease-linear"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Photo */}
        <img
          src={agent.image}
          alt={agent.name}
          className="absolute inset-0 w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          style={{ transform: "translateZ(0px)" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent" />

        {/* Specialty badge */}
        <div
          className="absolute top-6 left-6"
          style={{ transform: "translateZ(40px)" }}
        >
          <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-light px-3 py-1.5 bg-black/40 backdrop-blur-sm border border-brand-gold/30">
            {agent.specialty}
          </span>
        </div>

        {/* Name & info */}
        <div
          className="absolute bottom-6 left-6 right-6"
          style={{ transform: "translateZ(60px)" }}
        >
          <h4 className="text-2xl font-display font-light text-white mb-1 group-hover:text-brand-gold transition-colors duration-300">
            {agent.name}
          </h4>
          <p className="text-white/60 font-light text-sm tracking-wide mb-4">
            {agent.role}
          </p>
          <div className="h-[1px] w-full bg-white/10 mb-4" />
          <div className="flex items-center justify-between">
            <span className="text-white/50 text-xs font-light tracking-widest uppercase">
              {agent.deals}
            </span>
            <div className="flex gap-4">
              <button className="text-white/50 hover:text-brand-gold transition-colors duration-300">
                <Mail size={16} strokeWidth={1.5} />
              </button>
              <button className="text-white/50 hover:text-brand-gold transition-colors duration-300">
                <Phone size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AgentSection() {
  return (
    <section className="py-32 bg-brand-dark">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-brand-gold mb-4 font-light">
              Executive Team
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-light text-white leading-tight">
              Guided by <span className="italic text-white/60">Visionaries</span>
            </h3>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group flex items-center gap-4 text-white hover:text-brand-gold transition-colors duration-300"
          >
            <span className="uppercase tracking-[0.2em] text-sm font-light">
              Meet the Full Team
            </span>
            <ArrowRight
              className="group-hover:translate-x-2 transition-transform duration-300"
              strokeWidth={1}
            />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {agents.map((agent, idx) => (
            <AgentCard key={idx} agent={agent} delay={idx * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
