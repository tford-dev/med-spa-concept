export type ServiceCategory = "Injectables" | "Skin & Facials" | "Laser & Advanced" | "Body & Wellness";

export type ContactMethod = "Call" | "Text" | "Email";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  teaser: string;
  description: string;
  heroImage: string;
  concernFocus: string[];
  benefits: string[];
  idealFor: string[];
  whatToExpect: string[];
  downtime: string;
  resultsTimeline: string;
  faq: FaqItem[];
  relatedServices: string[];
}

export interface LocationPage {
  slug: string;
  city: string;
  countyLabel: string;
  neighborhoodNotes: string;
  headline: string;
  intro: string;
  whyClientsChooseUs: string[];
  featuredServiceSlugs: string[];
  faq: FaqItem[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishDate: string;
  readTime: string;
  heroImage: string;
  intro: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
  faq: FaqItem[];
  relatedServiceSlugs: string[];
  relatedConcernSlugs: string[];
}

export interface ConcernPage {
  slug: string;
  title: string;
  summary: string;
  heroImage: string;
  about: string;
  signs: string[];
  treatmentApproach: string[];
  recommendedServiceSlugs: string[];
  faq: FaqItem[];
}

export interface Testimonial {
  name: string;
  location: string;
  category: "Injectables" | "Skin" | "Laser" | "Membership";
  rating: number;
  quote: string;
  service: string;
}

export interface GalleryItem {
  id: string;
  treatment: string;
  concern: string;
  sessions: string;
  category: "Injectables" | "Skin" | "Laser" | "Body";
  beforeImage: string;
  afterImage: string;
  altBefore: string;
  altAfter: string;
}

export interface MembershipPlan {
  name: string;
  price: string;
  tagline: string;
  bestFor: string;
  perks: string[];
}
