"use client";

import { HeroParallax } from "@/components/ui/hero-parallax";

const products = [
  {
    title: "The Glass Pavilion",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Skyline Penthouse",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Azure Estate",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Villa L'Ocean",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Alpine Retreat",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Desert Oasis",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Modern Minimalist",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Cliffside Manor",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Tropical Villa",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Urban Sanctuary",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600585154526-990dced4ea0d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Historic Chateau",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Lakefront Lodge",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600607688969-a5bfcd394f12?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Coastal Modern",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Equestrian Estate",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Billionaire's Row",
    link: "#",
    thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
  },
];

export function Hero() {
  return <HeroParallax products={products} />;
}
