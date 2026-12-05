export interface Project {
  slug: string;
  title: string;
  role: 'Interaction & Development' | 'Design & Development';
  credits?: { design?: string; development?: string };
  location: string;
  year: number;
  client?: string;
  services: string[];
  images: string[];
  liveUrl?: string;
  featured: boolean;
}

export interface Greeting {
  lang: string;
  text: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string; // SVG path or component name
}

export interface ServiceOption {
  value: string;
  label: string;
}