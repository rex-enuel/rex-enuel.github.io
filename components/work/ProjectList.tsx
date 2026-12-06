'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { WorkCard } from './WorkCard';
import { Project } from '@/lib/types';

gsap.registerPlugin(ScrollTrigger);

interface ProjectListProps {
  projects: Project[];
}

export function ProjectList({ projects }: ProjectListProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-card', {
        x: -40,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 85%',
        },
      });
    }, listRef);

    return () => ctx.revert();
  }, []);

  if (projects.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-mono text-muted">No projects found matching your filters.</p>
      </div>
    );
  }

  return (
    <div
      ref={listRef}
      className="space-y-4"
      role="list"
      aria-label="Projects list"
    >
      {projects.map((project) => (
        <WorkCard key={project.slug} project={project} variant="list" />
      ))}
    </div>
  );
}