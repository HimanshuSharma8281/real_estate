"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How does Aetheris Voyage source off-market properties?",
    answer: "Our global network of private wealth managers, developers, and elite clientele allows us to access properties long before they reach the public market. Over 60% of our transactions are conducted entirely off-market to ensure maximum discretion."
  },
  {
    question: "Do you offer property management services after purchase?",
    answer: "Yes, our white-glove concierge division provides comprehensive estate management. From staffing and security to maintenance and seasonal preparation, we ensure your property is impeccably maintained year-round."
  },
  {
    question: "How do you ensure discretion during high-profile transactions?",
    answer: "We utilize strict non-disclosure agreements, encrypted communications, and secure private viewing arrangements. Our team is trained to handle high-profile individuals, ensuring your identity and transaction details remain strictly confidential."
  },
  {
    question: "What is your typical minimum property value?",
    answer: "While we evaluate every unique architectural masterpiece on its own merits, our curated portfolio typically features properties starting at $10 million, focusing primarily on ultra-prime global markets."
  }
];

function AccordionItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center py-6 md:py-8 text-left group"
      >
        <span className={cn(
          "text-xl md:text-2xl font-display font-light transition-colors duration-300 pr-8",
          isOpen ? "text-brand-gold" : "text-white group-hover:text-white/80"
        )}>
          {question}
        </span>
        <div className="flex-shrink-0 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-colors duration-300 group-hover:border-brand-gold/50">
          {isOpen ? (
            <Minus size={16} className="text-brand-gold" strokeWidth={1.5} />
          ) : (
            <Plus size={16} className="text-white" strokeWidth={1.5} />
          )}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-white/60 font-light leading-relaxed text-lg max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-brand-dark">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/3"
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-brand-gold mb-4 font-light">
              Client Inquiries
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-light text-white leading-tight mb-8">
              Frequently <br /> <span className="italic text-white/60">Asked</span> Questions
            </h3>
            <p className="text-white/50 font-light leading-relaxed text-balance">
              Find answers to common questions about our process, services, and commitment to excellence. For specific inquiries, our advisors are always available.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-2/3"
          >
            <div className="border-t border-white/10">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === idx}
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
