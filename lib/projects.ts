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
      '/assets/projects/project-one/desktop.svg',
      '/assets/projects/project-one/mobile.svg',
      '/assets/projects/project-one/detail1.svg',
      '/assets/projects/project-one/detail2.svg',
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
      '/assets/projects/project-two/desktop.svg',
      '/assets/projects/project-two/mobile.svg',
      '/assets/projects/project-two/detail1.svg',
      '/assets/projects/project-two/detail2.svg',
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
      '/assets/projects/project-three/desktop.svg',
      '/assets/projects/project-three/mobile.svg',
      '/assets/projects/project-three/detail1.svg',
      '/assets/projects/project-three/detail2.svg',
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