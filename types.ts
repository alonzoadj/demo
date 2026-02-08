
export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
  colorClass: string;
}
