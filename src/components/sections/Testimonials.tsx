"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote: "Aetheris Voyage understood our vision for a coastal retreat perfectly. The level of detail and access to off-market properties was simply unprecedented.",
    author: "Elena Rostova",
    role: "Tech Entrepreneur"
  },
  {
    quote: "The purchasing process of our penthouse in Manhattan was handled with absolute discretion and professionalism. A truly white-glove experience from start to finish.",
    author: "Marcus Chen",
    role: "Investment Banker"
  },
  {
    quote: "Their curated portfolio is unmatched. We found an architectural masterpiece that wasn't even listed publicly. They are the standard for luxury real estate.",
    author: "Sarah & James Sterling",
    role: "Art Collectors"
  }
];

const metrics = [
  { value: 2.5, suffix: "B+", label: "Sales Volume" },
  { value: 150, suffix: "+", label: "Exclusive Properties" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 24, suffix: "/7", label: "Concierge Access" }
];

function AnimatedCounter({ value, suffix }: { value: number, suffix: string }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count % 1 !== 0 ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-32 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-6 md:px-12">
        {/* Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 mb-32 border-y border-white/5 py-16">
          {metrics.map((metric, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="text-center flex flex-col items-center justify-center"
            >
              <div className="text-4xl md:text-5xl font-display font-light text-brand-gold mb-2">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/50 font-light">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto text-center relative">
          <Quote className="mx-auto mb-10 text-white/10" size={64} strokeWidth={1} />
          
          <div className="min-h-[200px] flex items-center justify-center">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ 
                  opacity: activeIndex === idx ? 1 : 0,
                  scale: activeIndex === idx ? 1 : 0.95,
                  pointerEvents: activeIndex === idx ? "auto" : "none",
                  position: activeIndex === idx ? "relative" : "absolute"
                }}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="w-full"
              >
                <p className="text-2xl md:text-3xl lg:text-4xl font-display font-light text-white leading-relaxed mb-10 text-balance">
                  "{testimonial.quote}"
                </p>
                <div>
                  <h4 className="text-lg text-white font-light mb-1">{testimonial.author}</h4>
                  <p className="text-brand-gold text-sm uppercase tracking-widest font-light">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-16">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className="group p-2"
              >
                <div className={cn(
                  "w-12 h-[1px] transition-all duration-500",
                  activeIndex === idx ? "bg-brand-gold" : "bg-white/20 group-hover:bg-white/50"
                )} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
