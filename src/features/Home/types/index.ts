export interface StatItem {
  id: string;
  label: string;
  value: string;
  icon?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TrustItem {
  id: string;
  name: string;
  logo: string;
}

export interface VideoItem {
  id: string;
  title: string;
  url: string;
  thumbnail?: string;
}