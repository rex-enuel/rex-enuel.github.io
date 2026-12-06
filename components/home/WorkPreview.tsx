'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { getFeaturedProjects } from '@/lib/projects';

export function WorkPreview() {
  const featuredProjects = getFeaturedProjects();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-preview-title', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.work-preview-card', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.work-preview-cta', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <h2 className="work-preview-title font-heading text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
              Selected Work
            </h2>
            <p className="work-preview-title font-mono text-sm text-muted mt-2">
              Featured projects from the last two years
            </p>
          </div>
          <Link
            href="/work"
            className="work-preview-cta font-mono text-sm text-accent hover:text-white transition-colors flex items-center gap-2"
          >
            View all work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <Link key={project.slug} href={`/work/${project.slug}`} className="block">
              <Card
                image={project.images[0]}
                title={project.title}
                subtitle={`${project.location} • ${project.year}`}
                variant="featured"
                href={`/work/${project.slug}`}
                className="work-preview-card"
              >
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.services.slice(0, 3).map((service) => (
                    <span
                      key={service}
                      className="font-mono text-xs px-2 py-1 bg-white/5 border border-white/10 rounded"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}