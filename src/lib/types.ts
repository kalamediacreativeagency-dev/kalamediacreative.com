export interface ServiceItem {
  id: number;
  code: string;
  title: string;
  description: string;
  tags: string;
  image_url: string | null;
  sort_order: number;
}

export interface WhyUsItem {
  id: number;
  code: string;
  title: string;
  description: string;
  points_json: string;
  sort_order: number;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image_url: string | null;
  project_url: string | null;
  sort_order: number;
}

export interface PricingPackage {
  id: number;
  name: string;
  group_type: "main" | "addon";
  subtitle: string;
  features_json: string;
  price_label: string;
  price_unit: string;
  cta_text: string;
  cta_url: string | null;
  is_featured: number;
  sort_order: number;
}

export interface TestimonialItem {
  id: number;
  rating: string;
  quote: string;
  client_name: string | null;
  client_role: string | null;
  is_active: number;
}

export interface PostItem {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  author: string;
  published_at: string | null;
  is_published: number;
  cover_image: string | null;
}

export interface ClientItem {
  id: number;
  name: string;
  logo_url: string;
  style: string;
  sort_order: number;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  sort_order: number;
}

export interface InstagramPostItem {
  id: number;
  post_url: string;
  caption: string;
  image_url: string | null;
  sort_order: number;
}
