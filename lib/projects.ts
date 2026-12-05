import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    slug: 'saas-platform',
    title: 'SaaS Platform',
    role: 'Interaction & Development',
    credits: { design: 'TBD', development: 'Emmanuel Okechukwu' },
    location: 'Lagos, Nigeria',
    year: 2024,
    client: 'Confidential',
    services: ['Web App', 'Dashboard', 'API'],
    images: [
      '/assets/projects/saas-platform/desktop.jpg',
      '/assets/projects/saas-platform/mobile.jpg',
      '/assets/projects/saas-platform/detail1.jpg',
      '/assets/projects/saas-platform/detail2.jpg',
    ],
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    slug: 'developer-tool',
    title: 'Developer Tool',
    role: 'Design & Development',
    credits: { design: 'Emmanuel Okechukwu', development: 'Emmanuel Okechukwu' },
    location: 'Remote',
    year: 2024,
    client: 'Open Source',
    services: ['Web App', 'CLI', 'API'],
    images: [
      '/assets/projects/developer-tool/desktop.jpg',
      '/assets/projects/developer-tool/mobile.jpg',
      '/assets/projects/developer-tool/detail1.jpg',
      '/assets/projects/developer-tool/detail2.jpg',
    ],
    liveUrl: 'https://github.com',
    featured: true,
  },
  {
    slug: 'security-dashboard',
    title: 'Security Dashboard',
    role: 'Interaction & Development',
    credits: { design: 'TBD', development: 'Emmanuel Okechukwu' },
    location: 'Lagos, Nigeria',
    year: 2025,
    client: 'Confidential',
    services: ['Security Audit', 'Dashboard', 'Web App'],
    images: [
      '/assets/projects/security-dashboard/desktop.jpg',
      '/assets/projects/security-dashboard/mobile.jpg',
      '/assets/projects/security-dashboard/detail1.jpg',
      '/assets/projects/security-dashboard/detail2.jpg',
    ],
    liveUrl: 'https://example.com',
    featured: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find(p => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter(p => p.featured);
}

export function getAllProjects(): Project[] {
  return PROJECTS;
}

export function getProjectPaths(): string[] {
  return PROJECTS.map(p => p.slug);
}

export function getPrevNextSlugs(currentSlug: string): { prev: string | null; next: string | null } {
  const slugs = PROJECTS.map(p => p.slug);
  const index = slugs.indexOf(currentSlug);
  return {
    prev: index > 0 ? slugs[index - 1] : null,
    next: index < slugs.length - 1 ? slugs[index + 1] : null,
  };
}