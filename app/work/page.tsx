'use client';

import { useState, useMemo, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FilterPills } from '@/components/work/FilterPills';
import { DropdownFilter } from '@/components/work/DropdownFilter';
import { ProjectGrid } from '@/components/work/ProjectGrid';
import { ProjectList } from '@/components/work/ProjectList';
import { getAllProjects } from '@/lib/projects';
import { SERVICE_OPTIONS } from '@/lib/constants';
import { Project } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';

type CategoryFilter = 'all' | 'design' | 'development';

interface GitHubProject {
  slug: string;
  title: string;
  description: string;
  repoUrl: string;
  image: string;
  technologies: string[];
}

const GITHUB_PROJECTS: GitHubProject[] = [
  {
    slug: 'hillcrest-college',
    title: 'Hillcrest College',
    description: 'A comprehensive school management platform with student portals, fee management, and academic tracking.',
    repoUrl: 'https://github.com/rex-enuel/hillcrest-college',
    image: '/assets/projects/hillcrest/desktop.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
  },
  {
    slug: 'springfield-school',
    title: 'Springfield School',
    description: 'Modern school website with admissions portal, event management, and parent communication system.',
    repoUrl: 'https://github.com/rex-enuel/springfield-school',
    image: '/assets/projects/springfield/desktop.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sanity CMS', 'Vercel'],
  },
];

export default function WorkPage() {
  const allProjects = getAllProjects();
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [clientFilter, setClientFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'year' | 'title'>('year');

  const pageRef = useRef<HTMLDivElement>(null);
  const githubSectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.filter-bar', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.2,
      });

      gsap.from('.github-projects-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: githubSectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.github-project-card', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: githubSectionRef.current,
          start: 'top 80%',
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const filteredProjects = useMemo(() => {
    return allProjects.filter((project) => {
      // Category filter (based on role)
      if (categoryFilter !== 'all') {
        const isDesign = project.role === 'Design & Development';
        const isDevelopment = project.role === 'Interaction & Development';
        if (categoryFilter === 'design' && !isDesign) return false;
        if (categoryFilter === 'development' && !isDevelopment) return false;
      }

      // Client filter
      if (clientFilter && project.client) {
        if (!project.client.toLowerCase().includes(clientFilter.toLowerCase())) return false;
      }

      // Location filter
      if (locationFilter && project.location) {
        if (!project.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;
      }

      // Service filter
      if (serviceFilter) {
        if (!project.services.some(s => s.toLowerCase().includes(serviceFilter.toLowerCase()))) return false;
      }

      // Year filter
      if (yearFilter) {
        if (project.year !== parseInt(yearFilter)) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'year') {
        return b.year - a.year; // Newest first
      }
      return a.title.localeCompare(b.title);
    });
  }, [allProjects, categoryFilter, clientFilter, locationFilter, serviceFilter, yearFilter, sortBy]);

  // Get unique values for dropdown options
  const clients = useMemo(() => {
    const unique = Array.from(new Set(allProjects.map(p => p.client).filter((c): c is string => Boolean(c))));
    return unique.map(c => ({ value: c, label: c }));
  }, [allProjects]);

  const locations = useMemo(() => {
    const unique = Array.from(new Set(allProjects.map(p => p.location).filter((l): l is string => Boolean(l))));
    return unique.map(l => ({ value: l, label: l }));
  }, [allProjects]);

  const years = useMemo(() => {
    const unique = Array.from(new Set(allProjects.map(p => p.year))).sort((a, b) => b - a);
    return unique.map(y => ({ value: String(y), label: String(y) }));
  }, [allProjects]);

  const hasActiveFilters = clientFilter || locationFilter || serviceFilter || yearFilter || categoryFilter !== 'all';

  const clearFilters = () => {
    setCategoryFilter('all');
    setClientFilter('');
    setLocationFilter('');
    setServiceFilter('');
    setYearFilter('');
  };

  return (
    <main className="min-h-screen bg-base text-white" ref={pageRef}>
      <Header />

      <section className="pt-32 px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="work-header mb-12">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
              Work
            </h1>
            <p className="font-mono text-sm text-muted mt-2">
              {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
            </p>
          </div>

          {/* Filter Bar */}
          <div className="filter-bar flex flex-col gap-6 mb-10">
            {/* Category Filter Pills */}
            <FilterPills activeFilter={categoryFilter} onFilterChange={setCategoryFilter} />

            {/* Dropdown Filters */}
            <div className="flex flex-wrap items-center gap-4">
              <DropdownFilter
                label="Client"
                options={clients}
                value={clientFilter}
                onChange={setClientFilter}
                placeholder="All Clients"
              />
              <DropdownFilter
                label="Location"
                options={locations}
                value={locationFilter}
                onChange={setLocationFilter}
                placeholder="All Locations"
              />
              <DropdownFilter
                label="Service"
                options={SERVICE_OPTIONS}
                value={serviceFilter}
                onChange={setServiceFilter}
                placeholder="All Services"
              />
              <DropdownFilter
                label="Year"
                options={years}
                value={yearFilter}
                onChange={setYearFilter}
                placeholder="All Years"
              />

              {/* Sort Dropdown */}
              <div className="w-full sm:w-40">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'year' | 'title')}
                  className="w-full bg-transparent border-b-2 border-muted/30 text-white placeholder:text-muted/50 px-0 py-3 font-sans text-sm outline-none appearance-none"
                >
                  <option value="year">Newest First</option>
                  <option value="title">A–Z</option>
                </select>
              </div>

              {/* Clear Filters Button */}
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="ml-auto"
                >
                  Clear filters
                </Button>
              )}
            </div>
          </div>

          {/* View Toggle & Projects */}
          <div className="flex flex-col gap-6">
            {/* View Mode Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                </Button>
              </div>
            </div>

            {/* Projects Container */}
            <div className="projects-container">
              {viewMode === 'grid' ? (
                <ProjectGrid projects={filteredProjects} />
              ) : (
                <ProjectList projects={filteredProjects} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* GitHub Project Snapshots Section */}
      <section ref={githubSectionRef} className="px-6 py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="github-projects-header mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-light tracking-tight mb-4">
              GitHub Project Snapshots
            </h2>
            <p className="font-mono text-sm text-muted max-w-2xl">
              Open-source and client projects hosted on GitHub. Click to view repositories.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {GITHUB_PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="github-project-card group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-accent/50 hover:shadow-[0_0_40px_rgba(0,255,255,0.1)]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} - Desktop preview`}
                    fill
                    className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-base/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-xl font-light tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-white/70 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-full text-white/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm text-accent hover:text-accent/70 transition-colors"
                  >
                    View on GitHub
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}