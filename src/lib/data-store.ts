import { Property, Testimonial, BlogPost, Inquiry, SiteSettings } from '@/types';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  realtorName: "Akankshya",
  tagline: "Michigan Realtor | Senior Underwriter | Home Matchmaker",
  bioHeadline: "Combining Deep Mortgage Expertise with Passionate Home Matching",
  bioParagraph1: "Hi, I'm Akankshya! As a licensed Michigan Realtor and seasoned Senior Mortgage Underwriter, I bring a rare, high-leverage skill set to every transaction. While traditional realtors guide you through viewings, I evaluate property valuation risk, financing approval bottlenecks, appraisal buffers, and deal structures before we even write an offer.",
  bioParagraph2: "Operating across Metro Detroit and Southeast Michigan (#goldenkeygroup), my mission is simple: deliver a fun, stress-free, and results-driven experience where you get maximum value and complete peace of mind. Honest, dedicated, and deeply committed to matching hearts with homes 💜",
  underwriterAdvantageText: "Because I analyze loan files and appraisals daily, my clients never overpay, face appraisal gaps unprepared, or run into financing surprises at closing.",
  phone: "(248) 890-4123",
  email: "akankshya@goldenkeymichigan.com",
  instagramHandle: "@realtorakankshya",
  instagramUrl: "https://www.instagram.com/realtorakankshya",
  officeLocation: "Bloomfield Hills & Metro Detroit, Michigan, USA",
  propertiesSoldTotal: "120+",
  salesVolume: "$48M+",
  avgDaysOnMarket: "14 Days",
};

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 1,
    title: "The Bloomfield Manor & Private Gardens",
    slug: "the-bloomfield-manor-and-private-gardens",
    price: 1250000,
    address: "4820 Turtle Creek Ln",
    city: "Bloomfield Hills",
    state: "MI",
    zip: "48304",
    bedrooms: 5,
    bathrooms: 4.5,
    sqft: 5400,
    propertyType: "Luxury Estate",
    status: "Active",
    listingType: "For Sale",
    featured: true,
    description: "An architectural masterpiece in prestigious Bloomfield Hills. Features soaring ceilings, custom millwork, chef's kitchen with dual islands, primary suite with marble spa bath, resort-style heated pool, and private manicured grounds. Senior Underwriter Verified Valuation.",
    features: [
      "Chef's Kitchen with Viking Appliances",
      "Heated Gunite Pool & Patio",
      "Finished Walkout Lower Level",
      "3-Car Heated Garage",
      "Bloomfield Hills Schools"
    ],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-07-15"
  },
  {
    id: 2,
    title: "Modern Craftsman on Shain Park",
    slug: "modern-craftsman-on-shain-park",
    price: 875000,
    address: "320 S Bates St",
    city: "Birmingham",
    state: "MI",
    zip: "48009",
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 3250,
    propertyType: "Single Family",
    status: "Active",
    listingType: "For Sale",
    featured: true,
    description: "Walkable downtown Birmingham luxury! Built in 2022, this modern craftsman features European oak flooring, quartz waterfall island, high-efficiency mechanicals, covered cedar porch, and luxury primary retreat steps from restaurants and boutiques.",
    features: [
      "Walkable to Downtown Birmingham",
      "Custom Quartz Waterfall Countertops",
      "EV Charging Ready Garage",
      "Smart Home Automation",
      "Custom Built-in Closet Systems"
    ],
    images: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-07-18"
  },
  {
    id: 3,
    title: "Somerset Executive Villa",
    slug: "somerset-executive-villa",
    price: 649000,
    address: "5412 Crestview Dr",
    city: "Troy",
    state: "MI",
    zip: "48098",
    bedrooms: 4,
    bathrooms: 2.5,
    sqft: 2980,
    propertyType: "Single Family",
    status: "Pending",
    listingType: "For Sale",
    featured: true,
    description: "Beautifully updated colonial in Troy's highly sought-after Somerset district. Open floor plan, light-filled sunroom, modernized granite kitchen, oversized deck for entertaining, and top-rated Troy school district.",
    features: [
      "Troy Blue Ribbon Schools",
      "Four Seasons Sunroom",
      "Hardwood Floors Throughout Main Level",
      "Updated Master Suite",
      "Quiet Cul-de-sac Location"
    ],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-07-10"
  },
  {
    id: 4,
    title: "Ann Arbor Historic Boulevard Estate",
    slug: "ann-arbor-historic-boulevard-estate",
    price: 980000,
    address: "1420 Geddes Ave",
    city: "Ann Arbor",
    state: "MI",
    zip: "48104",
    bedrooms: 4,
    bathrooms: 3.0,
    sqft: 3600,
    propertyType: "Single Family",
    status: "Active",
    listingType: "For Sale",
    featured: false,
    description: "Charming historic property close to the University of Michigan campus and Nichols Arboretum. Original architectural details blended seamlessly with luxury modern appliances and energy-efficient updates.",
    features: [
      "Minutes from U of M Campus & Hospital",
      "Restored Hardwood & Leadglass Windows",
      "Dual Furnace HVAC System",
      "Private Backyard Patio"
    ],
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-07-05"
  },
  {
    id: 5,
    title: "Novi Luxury Meadow Condo",
    slug: "novi-luxury-meadow-condo",
    price: 435000,
    address: "24890 Meadowbrook Rd",
    city: "Novi",
    state: "MI",
    zip: "48375",
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 2100,
    propertyType: "Condo",
    status: "Sold",
    listingType: "For Sale",
    featured: false,
    description: "Low-maintenance luxury living! Sunlit end-unit condo featuring main-floor primary suite, vaulted ceilings, attached 2-car garage, and community clubhouse with pool.",
    features: [
      "First-Floor Master Bedroom",
      "Vaulted Great Room with Gas Fireplace",
      "Private Trex Deck",
      "Maintenance-Free Living"
    ],
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-06-25"
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    clientName: "David & Sarah Miller",
    location: "Bloomfield Hills, MI",
    transactionType: "Bought Home",
    rating: 5,
    quote: "Akankshya's Senior Underwriter background was our secret weapon! She spotted appraisal buffers that saved us $25,000 during negotiations.",
    fullReview: "We were navigating a tough competitive market in Bloomfield Hills. Having Akankshya by our side made all the difference. Not only is she fun and energizing to work with, but her deep mortgage underwriting background meant we had zero surprises when it came to loan approval. She truly cares about her clients! 💜",
    clientAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    featured: true
  },
  {
    id: 2,
    clientName: "Marcus Vance",
    location: "Birmingham, MI",
    transactionType: "Sold Home",
    rating: 5,
    quote: "Sold our house in 8 days for $30k over asking price! Her pricing accuracy and staging strategy were spot-on.",
    fullReview: "Akankshya knows the Michigan market inside out. She priced our Birmingham property with precision backed by comps and underwriting risk metrics. We received 6 offers in the first weekend and closed effortlessly. Best realtor in Metro Detroit!",
    clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    featured: true
  },
  {
    id: 3,
    clientName: "Priya & Raj Patel",
    location: "Troy, MI",
    transactionType: "First-Time Buyer",
    rating: 5,
    quote: "As first-time home buyers, we felt completely supported. Akankshya guided us through every inspection and mortgage detail with total honesty.",
    fullReview: "Buying your first home can be daunting, but Akankshya made it an absolute joy! She took the time to explain every detail of interest rates, property taxes in Troy, and closing costs. We love our new home!",
    clientAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    featured: true
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 1,
    title: "5 Mortgage & Appraisal Myths Busted by a Senior Underwriter",
    slug: "5-mortgage-appraisal-myths-busted-by-senior-underwriter",
    category: "Mortgage & Underwriting",
    excerpt: "Learn what lenders really look for when evaluating your home purchase in Michigan, and how to avoid costly appraisal gaps.",
    content: "When buying a home in Metro Detroit or Southeast Michigan, appraisal gaps and financing hiccups can ruin a deal. As a Senior Underwriter turned Realtor, here are 5 key underwriting secrets that every buyer should know before submitting an offer...",
    author: "Akankshya",
    readTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-07-12"
  },
  {
    id: 2,
    title: "Top 7 Michigan Neighborhoods to Buy in 2026",
    slug: "top-7-michigan-neighborhoods-to-buy-in-2026",
    category: "Michigan Market Insights",
    excerpt: "From downtown Birmingham to Troy schools and Ann Arbor culture, explore the best places to live and invest in Michigan.",
    content: "Michigan's real estate market remains resilient and highly attractive for families, young professionals, and investors alike. In this guide, we dive deep into neighborhood safety, school rankings, property appreciation rates, and tax considerations across Metro Detroit...",
    author: "Akankshya",
    readTime: "6 min read",
    coverImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-07-08"
  },
  {
    id: 3,
    title: "The Ultimate Seller's Checklist: How to Maximize Equity in Metro Detroit",
    slug: "ultimate-sellers-checklist-maximize-equity-metro-detroit",
    category: "Seller Tips",
    excerpt: "Simple high-ROI upgrades, staging tactics, and pricing strategies that net sellers up to 7% more at closing.",
    content: "Preparing your Michigan property for listing requires strategic execution. Learn which repairs yield the highest return on investment, how digital curb appeal impacts buyer interest, and why pre-listing appraisals protect your equity...",
    author: "Akankshya",
    readTime: "4 min read",
    coverImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-06-30"
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 1,
    fullName: "Jennifer Lawrence",
    email: "jennifer.l@example.com",
    phone: "(248) 555-0192",
    inquiryType: "Buy",
    propertyId: 1,
    propertyTitle: "The Bloomfield Manor & Private Gardens",
    preferredTime: "Weekend Afternoons",
    message: "Hi Akankshya, I would love to schedule a private walkthrough of the Bloomfield Manor property this Saturday.",
    status: "New",
    createdAt: "2026-07-19"
  },
  {
    id: 2,
    fullName: "Robert Taylor",
    email: "rtaylor@example.com",
    phone: "(313) 555-0143",
    inquiryType: "Sell",
    message: "Looking to list our 4-bedroom colonial in Troy, MI. Would like a free home valuation and underwriting pricing review.",
    status: "Contacted",
    createdAt: "2026-07-18"
  }
];
