"use client";

import { TestimonialsColumn, type TestimonialItem } from "@/components/ui/testimonials-columns-1";
import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials: TestimonialItem[] = [
  {
    text: "Aetheris Voyage secured an off-market villa in Cap Ferrat that we didn't know existed. Their private network is, quite simply, untouchable.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces",
    name: "Isabelle Moreau",
    role: "Private Collector, Paris",
  },
  {
    text: "The architectural counsel alone justified the engagement. They walked us through a Palladio-inspired residence in Lake Como like curators, not brokers.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces",
    name: "Henrik Lindqvist",
    role: "Founder, Nordic Capital",
  },
  {
    text: "Discretion was non-negotiable for us. Every step of the Manhattan penthouse acquisition happened without a single public listing or press whisper.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=faces",
    name: "Victoria Ashford",
    role: "Philanthropist, New York",
  },
  {
    text: "From the first conversation in Singapore to keys in hand in Aspen, the team operated with the precision of a private bank. Truly a different standard.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces",
    name: "Daniel Park",
    role: "Tech Founder, Singapore",
  },
  {
    text: "They presented three estates in Monaco — all off-market, all considered. We closed on the second viewing. That is what curation looks like.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=faces",
    name: "Camille Devereux",
    role: "Family Office Director",
  },
  {
    text: "The level of due diligence and legal structuring around our Dubai acquisition was beyond anything we had experienced in twenty years of buying property.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=faces",
    name: "Rafael Mendes",
    role: "Investor, São Paulo",
  },
  {
    text: "What sets Aetheris apart is restraint. They never oversold — they listened, and then they revealed. The estate in Provence felt inevitable, not pitched.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=faces",
    name: "Anya Petrov",
    role: "Architect, London",
  },
  {
    text: "Our family needed a compound that could host twenty guests and feel private for two. They understood the brief on the first call. Remarkable.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces",
    name: "The Kensington Family",
    role: "Private Clients, London",
  },
  {
    text: "After thirty years of buying and selling in Mayfair, I assumed I had seen everything. Aetheris Voyage proved otherwise. The portfolio is in a different league.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=faces",
    name: "Lady Margaret Cavendish",
    role: "Estate Owner, Mayfair",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export function Voices() {
  return (
    <section id="voices" className="bg-black my-20 relative overflow-hidden">
      <div className="container z-10 mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[640px] mx-auto"
        >
          <div className="flex justify-center">
            <div className="border border-brand-gold/30 py-1.5 px-4 rounded-full inline-flex items-center gap-2">
              <Quote className="w-3.5 h-3.5 text-brand-gold" strokeWidth={1.5} />
              <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light">
                Voices
              </span>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light tracking-tight mt-6 text-white text-center">
            In their own <span className="italic text-brand-gold">words</span>
          </h2>
          <p className="text-center mt-5 text-white/60 font-light leading-relaxed">
            A private clientele, by definition, speaks quietly. Here is what
            they have said.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-16 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={18} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={22}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            duration={20}
          />
        </div>
      </div>
    </section>
  );
}
