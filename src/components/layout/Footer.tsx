"use client";

import Link from "next/link";
import { LogoCloud } from "@/components/ui/logo-cloud-3";

const pressLogos = [
  { src: "https://svgl.app/library/nvidia-wordmark-light.svg", alt: "Nvidia" },
  { src: "https://svgl.app/library/supabase_wordmark_light.svg", alt: "Supabase" },
  { src: "https://svgl.app/library/openai_wordmark_light.svg", alt: "OpenAI" },
  { src: "https://svgl.app/library/turso-wordmark-light.svg", alt: "Turso" },
  { src: "https://svgl.app/library/vercel_wordmark.svg", alt: "Vercel" },
  { src: "https://svgl.app/library/github_wordmark_light.svg", alt: "GitHub" },
  { src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg", alt: "Claude AI" },
  { src: "https://svgl.app/library/clerk-wordmark-light.svg", alt: "Clerk" },
];

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16.11 7.66 16.12 7.65" />
      <path d="M15.24 10.41a3.5 3.5 0 1 1-6.48-1.82 3.5 3.5 0 0 1 6.48 1.82z" />
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] pt-32 pb-12 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">

          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col items-start group mb-8">
              <span className="font-display font-light text-2xl tracking-[0.2em] text-white">
                AETHERIS
              </span>
              <span className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-brand-gold mt-1">
                Voyage
              </span>
            </Link>
            <p className="text-white/50 font-light text-sm leading-relaxed mb-8 max-w-sm">
              The premier destination for luxury real estate and architectural masterpieces worldwide.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/50 hover:text-white transition-colors duration-300">
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors duration-300">
                <TwitterIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors duration-300">
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-display uppercase tracking-[0.2em] text-white mb-8">Portfolio</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Featured Properties</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">New Developments</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Off-Market Exclusives</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Recently Sold</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-display uppercase tracking-[0.2em] text-white mb-8">Company</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Our Story</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">The Team</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Press & Media</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-display uppercase tracking-[0.2em] text-white mb-8">Newsletter</h4>
            <p className="text-white/50 font-light text-sm mb-6">
              Subscribe for exclusive market insights and private listings.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full bg-transparent border-b border-white/20 focus:border-brand-gold py-3 text-white font-light focus:outline-none transition-colors text-sm pr-20"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full text-xs uppercase tracking-widest text-brand-gold hover:text-white transition-colors font-light"
              >
                Submit
              </button>
            </form>
          </div>

        </div>

        {/* Press & Partners */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light mb-3">
              Press &amp; Partners
            </p>
            <h3 className="text-2xl md:text-3xl font-display font-light text-white tracking-tight">
              As featured in{" "}
              <span className="italic text-white/60">leading publications</span>
            </h3>
          </div>
          <LogoCloud logos={pressLogos} />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
          <p className="text-white/30 text-xs font-light tracking-wide">
            &copy; {new Date().getFullYear()} Aetheris Voyage. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/30 hover:text-white text-xs font-light transition-colors tracking-wide">Privacy Policy</Link>
            <Link href="#" className="text-white/30 hover:text-white text-xs font-light transition-colors tracking-wide">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
