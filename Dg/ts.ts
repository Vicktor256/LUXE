src/lib/data.ts
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";
import agent1 from "@/assets/agent-1.jpg";
import agent2 from "@/assets/agent-2.jpg";
import agent3 from "@/assets/agent-3.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
export const COMPANY = {
  name: "LuxeNest Realty",
  tagline: "Nigeria's address for extraordinary living",
  phone: "+234 801 234 5678",
  whatsapp: "2348012345678",
  email: "hello@luxenest.ng",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
};
export type Agent = {
  id: string;
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
  bio: string;
  listings: number;
  experience: number;
};
export const agents: Agent[] = [
  {
    id: "amara-okafor",
    name: "Amara Okafor",
    role: "Principal Partner & CEO",
    image: agent1,
    phone: "+234 801 234 5678",
    email: "amara@luxenest.ng",
    bio: "With over 15 years brokering Lagos' most coveted addresses, Amara has closed landmark deals across Banana Island and Ikoyi. She leads LuxeNest with an obsession for discretion and detail.",
    listings: 48,
    experience: 15,
  },
  {
    id: "tunde-adeyemi",
    name: "Tunde Adeyemi",
    role: "Head of Luxury Sales",
    image: agent2,
    phone: "+234 802 345 6789",
    email: "tunde@luxenest.ng",
    bio: "Tunde specialises in waterfront and smart-home properties across Victoria Island and Lekki. His clients value his sharp negotiation and deep market intelligence.",
    listings: 37,
    experience: 11,
  },
  {
    id: "chiamaka-eze",
    name: "Chiamaka Eze",
    role: "Senior Property Consultant",
    image: agent3,
    phone: "+234 803 456 7890",
    email: "chiamaka@luxenest.ng",
    bio: "Covering Abuja's prestige neighbourhoods of Maitama and Asokoro, Chiamaka pairs first-time luxury buyers and investors with homes that hold their value.",
    listings: 29,
    experience: 8,
  },
];
export type Property = {
  id: string;
  title: string;
  location: string;
  city: string;
  price: number;
  status: "For Sale" | "For Rent";
  type: "Villa" | "Penthouse" | "Duplex" | "Terrace" | "Apartment" | "Mansion";
  beds: number;
  baths: number;
  area: number;
  image: string;
  gallery: string[];
  featured: boolean;
  description: string;
  features: string[];
  agentId: string;
};
export const properties: Property[] = [
  {
    id: "banana-island-waterfront-villa",
    title: "Banana Island Waterfront Villa",
    location: "Banana Island, Ikoyi",
    city: "Lagos",
    price: 1850000000,
    status: "For Sale",
    type: "Villa",
    beds: 6,
    baths: 7,
    area: 1100,
    image: property1,
    gallery: [property1, property5, property6],
    featured: true,
    description:
      "An architectural statement set on the most prestigious island in Nigeria. This six-bedroom waterfront villa pairs floor-to-ceiling glass with a private jetty, infinity pool and uninterrupted lagoon views — a rare trophy asset for the discerning few.",
    features: [
      "Private waterfront jetty",
      "Infinity edge pool",
      "Cinema & wine cellar",
      "Staff quarters",
      "Smart-home automation",
      "24/7 estate security",
    ],
    agentId: "amara-okafor",
  },
  {
    id: "ikoyi-skyline-penthouse",
    title: "Ikoyi Skyline Penthouse",
    location: "Old Ikoyi",
    city: "Lagos",
    price: 920000000,
    status: "For Sale",
    type: "Penthouse",
    beds: 4,
    baths: 5,
    area: 540,
    image: property2,
    gallery: [property2, property5, property1],
    featured: true,
    description:
      "Crowning one of Ikoyi's finest residential towers, this full-floor penthouse offers panoramic city and lagoon views, a private lift lobby, and resort-grade amenities steps from your door.",
    features: [
      "Private lift access",
      "Wraparound balconies",
      "Rooftop pool & gym",
      "Concierge service",
      "Backup power & inverter",
      "Two parking bays",
    ],
    agentId: "amara-okafor",
  },
  {
    id: "lekki-phase-1-smart-duplex",
    title: "Lekki Phase 1 Smart Duplex",
    location: "Lekki Phase 1",
    city: "Lagos",
    price: 480000000,
    status: "For Sale",
    type: "Duplex",
    beds: 5,
    baths: 6,
    area: 620,
    image: property3,
    gallery: [property3, property5, property6],
    featured: true,
    description:
      "A beautifully finished five-bedroom detached duplex on a quiet Lekki Phase 1 street. Fully automated, gated and move-in ready, it balances family comfort with executive style.",
    features: [
      "Fully fitted kitchen",
      "All rooms en-suite",
      "Solar & inverter system",
      "Boys' quarters",
      "Ample parking",
      "Gated compound",
    ],
    agentId: "tunde-adeyemi",
  },
  {
    id: "maitama-garden-terrace",
    title: "Maitama Garden Terrace",
    location: "Maitama District",
    city: "Abuja",
    price: 350000000,
    status: "For Sale",
    type: "Terrace",
    beds: 4,
    baths: 4,
    area: 410,
    image: property4,
    gallery: [property4, property5, property3],
    featured: true,
    description:
      "Set within a serene gated estate in Maitama, this elegant four-bedroom terrace blends classic proportions with modern finishes and landscaped communal gardens.",
    features: [
      "Landscaped gardens",
      "Estate clubhouse",
      "Family lounge",
      "Fitted wardrobes",
      "Borehole water system",
      "Controlled access",
    ],
    agentId: "chiamaka-eze",
  },
  {
    id: "ikoyi-grand-residence",
    title: "Grand Mansion Residence",
    location: "Banana Island, Ikoyi",
    city: "Lagos",
    price: 2400000000,
    status: "For Sale",
    type: "Mansion",
    beds: 8,
    baths: 9,
    area: 1600,
    image: property5,
    gallery: [property5, property1, property6],
    featured: false,
    description:
      "A palatial eight-bedroom mansion with double-height living halls, imported marble throughout and a chandelier-lit grand foyer. Built for entertaining at the highest level.",
    features: [
      "Grand double-height foyer",
      "Imported marble floors",
      "Home cinema",
      "Spa & gym",
      "Generator house",
      "Gatehouse & CCTV",
    ],
    agentId: "amara-okafor",
  },
  {
    id: "vi-twilight-smart-villa",
    title: "Victoria Island Smart Villa",
    location: "Victoria Island",
    city: "Lagos",
    price: 14500000,
    status: "For Rent",
    type: "Villa",
    beds: 5,
    baths: 6,
    area: 700,
    image: property6,
    gallery: [property6, property5, property1],
    featured: false,
    description:
      "A striking smart villa on Victoria Island with a glowing twilight facade, private pool and fully integrated home automation — available for premium annual lease.",
    features: [
      "Private swimming pool",
      "Smart lighting & climate",
      "Open-plan living",
      "Furnished option",
      "Backup power",
      "Secure parking for 4",
    ],
    agentId: "tunde-adeyemi",
  },
];
export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  initials: string;
};
export const testimonials: Testimonial[] = [
  {
    name: "Engr. Bola Akintola",
    location: "Bought in Ikoyi",
    quote:
      "LuxeNest found us a penthouse that wasn't even on the open market. The discretion and professionalism were world-class from viewing to handover.",
    initials: "BA",
  },
  {
    name: "Dr. Ngozi Umeh",
    location: "Bought in Maitama, Abuja",
    quote:
      "As a returning diaspora buyer, I needed people I could trust completely. Chiamaka guided me through everything remotely and the keys were in my hand stress-free.",
    initials: "NU",
  },
  {
    name: "Mr. & Mrs. Okonkwo",
    location: "Leased in Victoria Island",
    quote:
      "Every detail was handled. The team negotiated hard on our behalf and we moved into our dream villa in record time. Truly the gold standard in Lagos real estate.",
    initials: "OK",
  },
  {
    name: "Aisha Bello",
    location: "Investor, Lekki",
    quote:
      "Their market insight is unmatched. The duplex I bought through LuxeNest has already appreciated beautifully. I'll never use anyone else.",
    initials: "AB",
  },
];
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: string[];
};
export const blogPosts: BlogPost[] = [
  {
    slug: "lagos-luxury-market-2026",
    title: "The State of Lagos' Luxury Property Market in 2026",
    excerpt:
      "From Banana Island to Lekki, prime real estate continues to outperform. Here's where smart money is moving this year.",
    date: "June 18, 2026",
    readTime: "6 min read",
    category: "Market Insights",
    image: blog1,
    content: [
      "Lagos remains the beating heart of Nigeria's luxury property market, and 2026 has reinforced its resilience. Despite global headwinds, prime addresses in Ikoyi, Banana Island and Victoria Island have continued to command premium valuations, driven by limited supply and strong demand from both local high-net-worth individuals and the diaspora.",
      "Waterfront assets remain the crown jewels. Properties with direct lagoon access and private jetties are trading at significant premiums, with buyers prioritising privacy, security and turnkey smart-home integration over raw square metres.",
      "On the mainland and in emerging corridors like Lekki Phase 1 and Ikate, well-finished duplexes are proving to be the sweet spot for investors — strong rental yields paired with steady capital appreciation. For those entering the market, our advice is consistent: buy quality, buy location, and work with advisors who see the off-market deals before they ever go public.",
    ],
  },
  {
    slug: "first-time-luxury-buyer-guide",
    title: "A First-Timer's Guide to Buying Luxury Property in Nigeria",
    excerpt:
      "Title verification, due diligence and financing — a clear roadmap to your first premium purchase.",
    date: "June 2, 2026",
    readTime: "8 min read",
    category: "Buyer Guides",
    image: blog2,
    content: [
      "Buying your first luxury home in Nigeria is exciting, but the process rewards diligence. The single most important step is title verification — confirm that the property has a clean Certificate of Occupancy (C of O) or registered Governor's Consent, and conduct a search at the relevant Lands Registry.",
      "Engage a qualified property lawyer early. They will review the survey plan, deed of assignment and all governing documents before any money changes hands. Never rely on verbal assurances, no matter how prestigious the address.",
      "On financing, explore mortgage options through reputable banks and the National Housing Fund where eligible. Use our mortgage calculator to model your monthly repayments before committing. Finally, partner with a trusted brokerage — a good agent protects your interests, surfaces hidden gems and ensures every box is ticked at closing.",
    ],
  },
  {
    slug: "designing-timeless-interiors",
    title: "Designing Interiors That Stay Timeless",
    excerpt:
      "How Nigeria's most elegant homes balance contemporary design with lasting value.",
    date: "May 20, 2026",
    readTime: "5 min read",
    category: "Design & Living",
    image: blog3,
    content: [
      "The most desirable homes we sell share a common thread: interiors that feel current yet never chase fleeting trends. Timeless design begins with light — generous windows, double-height volumes and a neutral palette that lets architecture breathe.",
      "Invest in the bones of the home: quality flooring, well-proportioned rooms and considered lighting. These elements outlast any single decorating style and protect resale value over the long term.",
      "Layer warmth through natural materials, locally crafted pieces and art that tells a story. A home that balances global sophistication with a distinctly Nigerian sense of hospitality will always stand apart — and always command a premium.",
    ],
  },
];
export function formatNaira(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `₦${(amount / 1_000_000_000).toFixed(amount % 1_000_000_000 === 0 ? 0 : 2)}B`;
  }
  if (amount >= 1_000_000) {
    return `₦${(amount / 1_000_000).toFixed(amount % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  return `₦${amount.toLocaleString("en-NG")}`;
}
export function getAgent(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}
export function getProperty(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}
export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
