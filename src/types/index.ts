export type NavLink = {
  label: string;
  href: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image?: string;
};

export type JobListing = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  category: string;
};

export type ServiceItem = {
  icon: React.ReactNode;
  title: string;
  description: string;
  accent: string;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type StatItem = {
  value: string;
  label: string;
};
