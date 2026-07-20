export interface Property {
  id: number | string;
  title: string;
  slug: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  propertyType: 'Single Family' | 'Condo' | 'Luxury Estate' | 'Townhouse';
  status: 'Active' | 'Pending' | 'Sold';
  listingType: 'For Sale' | 'For Rent';
  featured: boolean;
  description: string;
  features: string[];
  images: string[];
  primaryImage?: string;
  createdAt?: string;
}

export interface Testimonial {
  id: number | string;
  clientName: string;
  location: string;
  transactionType: 'Bought Home' | 'Sold Home' | 'First-Time Buyer' | 'Investment Property';
  rating: number;
  quote: string;
  fullReview?: string;
  clientAvatar?: string;
  featured?: boolean;
  createdAt?: string;
}

export interface BlogPost {
  id: number | string;
  title: string;
  slug: string;
  category: 'Michigan Market Insights' | 'Buyer Guides' | 'Seller Tips' | 'Mortgage & Underwriting';
  excerpt: string;
  content: string;
  author: string;
  readTime: string;
  coverImage: string;
  createdAt?: string;
}

export interface Inquiry {
  id: number | string;
  fullName: string;
  email: string;
  phone: string;
  inquiryType: 'Buy' | 'Sell' | 'Invest' | 'Consultation' | 'Tour Request';
  propertyId?: number | string;
  propertyTitle?: string;
  preferredTime?: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  createdAt?: string;
}

export interface SiteSettings {
  realtorName: string;
  tagline: string;
  bioHeadline: string;
  bioParagraph1: string;
  bioParagraph2: string;
  underwriterAdvantageText: string;
  phone: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  officeLocation: string;
  propertiesSoldTotal: string;
  salesVolume: string;
  avgDaysOnMarket: string;
}
