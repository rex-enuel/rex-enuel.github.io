import { Greeting, SocialLink, ServiceOption } from './types';

export const GREETINGS: Greeting[] = [
  { lang: 'English', text: 'Hello' },
  { lang: 'Yoruba', text: 'Bawo' },
  { lang: 'Igbo', text: 'Ndewo' },
  { lang: 'Hausa', text: 'Sannu' },
  { lang: 'Pidgin', text: 'How far' },
  { lang: 'French', text: 'Bonjour' },
  { lang: 'Spanish', text: 'Hola' },
  { lang: 'Portuguese', text: 'Olá' },
  { lang: 'Japanese', text: 'こんにちは' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Awwwards', url: 'https://awwwards.com', icon: 'awwwards' },
  { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
  { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
];

export const SERVICE_OPTIONS: ServiceOption[] = [
  { value: 'web-app', label: 'Web App' },
  { value: 'saas', label: 'SaaS Platform' },
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'api', label: 'API Development' },
  { value: 'security-audit', label: 'Security Audit' },
  { value: 'other', label: 'Other' },
];

export const CONTACT_EMAIL = 'emmanuel@example.com';
export const CONTACT_PHONE = '+234 800 000 0000';
export const BUSINESS_NAME = 'Emmanuel Okechukwu';
export const BUSINESS_COUNTRY = 'Nigeria';
export const TIMEZONE = 'Africa/Lagos';
export const EDITION_YEAR = new Date().getFullYear();