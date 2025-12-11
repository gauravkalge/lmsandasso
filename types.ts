import { LucideIcon } from 'lucide-react';

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  fullDescription: string;
  features: ServiceFeature[];
}

export interface TeamMember {
  name: string;
  role: string;
  qualification: string;
  image: string;
}

export interface Testimonial {
  text: string;
  author: string;
  company: string;
}

export enum Page {
  HOME = 'home',
  SERVICES = 'services',
  ABOUT = 'about',
  CONTACT = 'contact',
  SERVICE_DETAIL = 'service_detail'
}