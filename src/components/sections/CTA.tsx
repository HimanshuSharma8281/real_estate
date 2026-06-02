"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-brand-dark">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-dark/80 z-10" />
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop"
          alt="Luxury Architecture"
          className="w-full h-full object-cover filter grayscale"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20">
        <div className="glass-dark max-w-5xl mx-auto p-8 md:p-16 flex flex-col md:flex-row gap-16 relative overflow-hidden">
          {/* subtle gold gradient */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 flex flex-col justify-center"
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-brand-gold mb-6 font-light">
              Begin Your Journey
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-light text-white leading-tight mb-6">
              Connect With an <br />
              <span className="italic text-white/60">Advisor</span>
            </h3>
            <p className="text-white/60 font-light leading-relaxed mb-10 text-lg">
              Take the first step towards securing your next architectural masterpiece. Our advisors provide discreet, personalized consultations tailored to your unique requirements.
            </p>
            
            <div className="space-y-4 text-white/80 font-light text-sm">
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span>Beverly Hills Office</span>
                <span>+1 (310) 555-0198</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span>Monaco Office</span>
                <span>+377 98 00 00 00</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span>Email</span>
                <span>advisors@aetheris.com</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-light">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-white/20 focus:border-brand-gold py-3 text-white font-light focus:outline-none transition-colors rounded-none"
                  placeholder="Enter your name"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-light">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-white/20 focus:border-brand-gold py-3 text-white font-light focus:outline-none transition-colors rounded-none"
                  placeholder="Enter your email"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-light">Inquiry Type</label>
                <select className="w-full bg-transparent border-b border-white/20 focus:border-brand-gold py-3 text-white font-light focus:outline-none transition-colors appearance-none rounded-none cursor-pointer">
                  <option className="bg-brand-dark text-white">Acquisition</option>
                  <option className="bg-brand-dark text-white">Sale</option>
                  <option className="bg-brand-dark text-white">Advisory</option>
                  <option className="bg-brand-dark text-white">Other</option>
                </select>
              </div>
              
              <div className="space-y-2 pb-6">
                <label className="text-xs uppercase tracking-widest text-white/50 font-light">Message (Optional)</label>
                <textarea 
                  className="w-full bg-transparent border-b border-white/20 focus:border-brand-gold py-3 text-white font-light focus:outline-none transition-colors resize-none rounded-none"
                  placeholder="How can we assist you?"
                  rows={2}
                />
              </div>

              <button className="group relative w-full overflow-hidden px-8 py-5 border border-white/20 hover:border-brand-gold/50 transition-colors duration-500 bg-white/5 hover:bg-white/10">
                <div className="relative z-10 flex justify-between items-center text-white">
                  <span className="uppercase tracking-[0.2em] text-sm font-light">Submit Inquiry</span>
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" strokeWidth={1.5} />
                </div>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
