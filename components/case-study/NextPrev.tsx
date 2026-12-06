'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getProject, getPrevNextSlugs } from '@/lib/projects';
import { Project } from '@/lib/types';

gsap.registerPlugin(ScrollTrigger);

export interface NextPrevProps {
  currentSlug: string;
}

export function NextPrev({ currentSlug }: NextPrevProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const prevSlug = getPrevNextSlugs(currentSlug).prev;
  const nextSlug = getPrevNextSlugs(currentSlug).next;
  const prevProject = prevSlug ? getProject(prevSlug) : null;
  const nextProject = nextSlug ? getProject(nextSlug) : null;

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav-link', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: navRef.current,
          start: 'top 90%',
        },
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  if (!prevProject && !nextProject) {
    return null;
  }

  return (
    <nav
      ref={navRef}
      className="px-6 pb-16"
      aria-label="Project navigation"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Previous Project */}
          {prevProject && (
            <Link
              href={`/work/${prevProject.slug}`}
              className="nav-link group flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-lg hover:border-accent/50 hover:bg-white/10 transition-all duration-300"
              aria-label={`Previous project: ${prevProject.title}`}
            >
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-mono text-xs text-muted uppercase tracking-wide">Previous Project</p>
                <h3 className="font-heading text-lg font-medium truncate group-hover:text-accent transition-colors">
                  {prevProject.title}
                </h3>
                <p className="font-mono text-xs text-muted mt-1 truncate">
                  {prevProject.location} • {prevProject.year}
                </p>
              </div>
            </Link>
          )}

          {/* Next Project */}
          {nextProject && (
            <Link
              href={`/work/${nextProject.slug}`}
              className="nav-link group flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-lg hover:border-accent/50 hover:bg-white/10 transition-all duration-300 justify-end md:justify-start"
              aria-label={`Next project: ${nextProject.title}`}
            >
              <div className="flex-1 min-w-0 text-right md:text-left">
                <p className="font-mono text-xs text-muted uppercase tracking-wide">Next Project</p>
                <h3 className="font-heading text-lg font-medium truncate group-hover:text-accent transition-colors">
                  {nextProject.title}
                </h3>
                <p className="font-mono text-xs text-muted mt-1 truncate">
                  {nextProject.location} • {nextProject.year}
                </p>
              </div>
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}