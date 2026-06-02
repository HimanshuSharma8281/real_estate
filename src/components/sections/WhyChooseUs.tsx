"use client";

import FlowArt, { FlowSection } from "@/components/ui/story-scroll";
import { Globe, Key, Gem, Sparkles, ShieldCheck, Compass, Crown, Eye, Handshake, Building2, PenLine, Mountain } from "lucide-react";

export function WhyChooseUs() {
  return (
    <FlowArt aria-label="Aetheris Voyage story">
      {/* 01 — Who We Are */}
      <FlowSection
        aria-label="Who we are"
        style={{ backgroundColor: "#0a0a0a", color: "#f5f4f1" }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
          01 — Who we are
        </p>
        <hr className="my-[2vw] border-none border-t border-white/20" />
        <div>
          <h1 className="text-[clamp(3.5rem,12vw,14rem)] font-display font-light leading-[0.85] uppercase tracking-tight">
            Curated
            <br />
            Without
            <br />
            Compromise
          </h1>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/20" />
        <p className="mt-auto max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-light leading-relaxed text-white/70">
          Aetheris Voyage is an invitation-only atelier of architects, advisors,
          and curators. We don&apos;t list properties — we reveal them to a
          clientele that expects the exceptional.
        </p>
      </FlowSection>

      {/* 02 — The Mission */}
      <FlowSection
        aria-label="The mission"
        style={{ backgroundColor: "#f5f4f1", color: "#0a0a0a" }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
          02 — The mission
        </p>
        <hr className="my-[2vw] border-none border-t border-black/20" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-display font-light leading-[0.85] uppercase tracking-tight">
            Vision
            <br />
            First
            <br />
            Always
          </h2>
        </div>
        <hr className="my-[2vw] border-none border-t border-black/20" />
        <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-light leading-relaxed text-black/80">
          We exist to connect the world&apos;s most considered residences with
          the people capable of carrying them forward. Every introduction is
          deliberate, every detail is intentional.
        </p>
        <hr className="my-[2vw] border-none border-t border-black/20" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-brand-gold" strokeWidth={1.5} />
              Curation
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              A private portfolio shaped by hand, not algorithm. Each estate
              reviewed by our partners before it is ever shown.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-gold" strokeWidth={1.5} />
              Discretion
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Every transaction is conducted under NDA. Privacy is not policy —
              it is principle.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Crown className="w-4 h-4 text-brand-gold" strokeWidth={1.5} />
              Stewardship
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              We work with sellers and buyers for the long term — guiding
              legacy, not just closing deals.
            </p>
          </div>
        </div>
        <hr className="my-[2vw] border-none border-t border-black/20" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4 text-brand-gold" strokeWidth={1.5} />
              Advisory
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Market intelligence, architectural counsel, and lifestyle planning
              under one roof.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Globe className="w-4 h-4 text-brand-gold" strokeWidth={1.5} />
              Global reach
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Trusted partners in 32 cities. From Monaco to Malibu, access
              without borders.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Handshake className="w-4 h-4 text-brand-gold" strokeWidth={1.5} />
              Concierge
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              White-glove support from first viewing to final signature —
              and long after.
            </p>
          </div>
        </div>
        <hr className="my-[2vw] border-none border-t border-black/20" />
        <p className="mt-auto ml-auto max-w-[50ch] text-right text-[clamp(1rem,2.5vw,2rem)] font-light leading-relaxed">
          We don&apos;t move inventory. We move legacies.
        </p>
      </FlowSection>

      {/* 03 — How It Works */}
      <FlowSection
        aria-label="How it works"
        style={{ backgroundColor: "#1c1c1c", color: "#f5f4f1" }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
          03 — How it works
        </p>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-display font-light leading-[0.85] uppercase tracking-tight">
            Discover.
            <br />
            Decide.
            <br />
            Dwell.
          </h2>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-light leading-relaxed text-white/70">
          A private, three-movement journey — from introduction to keys in
          hand. Quietly orchestrated, never rushed.
        </p>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold">
              01 — Introduction
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              A confidential conversation to understand your ambitions,
              lifestyle, and the residence you have yet to find.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold">
              02 — Curation
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              A shortlist of off-market estates, private viewings, and
              architect-led tours arranged around your calendar.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold">
              03 — Acquisition
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Negotiation, due diligence, and discreet closing — managed end
              to end by a senior partner.
            </p>
          </div>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold">
              04 — Stewardship
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Onboarding into ownership — staffing, renovation, management,
              and ongoing advisory.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold">
              05 — Lifestyle
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Concierge access to design, travel, yachting, and cultural
              programming worldwide.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold">
              06 — Legacy
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Long-horizon planning for the residence, the portfolio, and the
              generations that come next.
            </p>
          </div>
        </div>
      </FlowSection>

      {/* 04 — The Vision */}
      <FlowSection
        aria-label="The vision"
        style={{ backgroundColor: "#0e1a2b", color: "#f5f4f1" }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
          04 — The vision
        </p>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-display font-light leading-[0.85] uppercase tracking-tight">
            The
            <br />
            Future
            <br />
            Of
            <br />
            Living
          </h2>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-light leading-relaxed text-white/70">
          We&apos;re not building a brokerage. We&apos;re building a new way
          for the world&apos;s rarest homes to find their next custodian.
        </p>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold flex items-center gap-2">
              <Gem className="w-4 h-4" strokeWidth={1.5} />
              $4.2B+
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              In prime property transacted by our partners in the last decade.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold flex items-center gap-2">
              <Globe className="w-4 h-4" strokeWidth={1.5} />
              32 Cities
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Trusted advisors across Europe, the Americas, and Asia-Pacific.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold flex items-center gap-2">
              <Building2 className="w-4 h-4" strokeWidth={1.5} />
              600+ Estates
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              Curated in the last year alone — fewer than 2% of listings we
              review make the portfolio.
            </p>
          </div>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-light leading-relaxed">
          The luxury market has been loud for too long. We are building the
          quiet alternative — a private channel for the residences that
          define an era.
        </p>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold flex items-center gap-2">
              <Key className="w-4 h-4" strokeWidth={1.5} />
              Off-market
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              80% of the residences we represent never appear on the open
              market.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold flex items-center gap-2">
              <Sparkles className="w-4 h-4" strokeWidth={1.5} />
              Architectural first
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              We assess every home through the lens of design intent and
              material integrity.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-gold flex items-center gap-2">
              <Mountain className="w-4 h-4" strokeWidth={1.5} />
              Built to last
            </p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
              We don&apos;t follow trends. We steward homes that age into
              significance.
            </p>
          </div>
        </div>
      </FlowSection>

      {/* 05 — Join Us */}
      <FlowSection
        aria-label="Join us"
        style={{ backgroundColor: "#000000", color: "#f5f4f1" }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
          05 — Begin the conversation
        </p>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-display font-light leading-[0.85] uppercase tracking-tight">
            Ready
            <br />
            When
            <br />
            You
            <br />
            Are
          </h2>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <p className="mt-auto max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-light leading-relaxed text-white/70">
          Begin in private. A single conversation with a partner is the start
          of every Aetheris Voyage.
        </p>
        <hr className="my-[2vw] border-none border-t border-white/15" />
        <div className="flex flex-wrap items-center gap-[3vw]">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-brand-gold text-brand-dark uppercase tracking-[0.2em] text-sm font-medium hover:bg-white transition-colors duration-300"
          >
            <PenLine className="w-4 h-4" strokeWidth={1.5} />
            Request an Introduction
          </a>
          <span className="text-white/50 text-sm tracking-wide">
            Strictly confidential · By appointment only
          </span>
        </div>
      </FlowSection>
    </FlowArt>
  );
}
