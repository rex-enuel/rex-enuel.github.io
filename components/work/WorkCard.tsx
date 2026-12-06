'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Project } from '@/lib/types';

interface WorkCardProps {
  project: Project;
  variant?: 'featured' | 'list';
}

export function WorkCard({ project, variant = 'featured' }: WorkCardProps) {
  return (
    <Link href={`/work/${project.slug}`} className="block">
      <Card
        image={project.images[0]}
        title={project.title}
        subtitle={`${project.location} • ${project.year}`}
        variant={variant}
        href={`/work/${project.slug}`}
        className="work-card"
      >
        <div className="flex flex-wrap gap-2 mt-4">
          {project.services.slice(0, variant === 'featured' ? 3 : 5).map((service) => (
            <span
              key={service}
              className="font-mono text-xs px-2 py-1 bg-white/5 border border-white/10 rounded"
            >
              {service}
            </span>
          ))}
        </div>
        {variant === 'list' && (
          <div className="flex items-center gap-4 text-muted font-mono text-xs mt-4">
            {project.client && <span>{project.client}</span>}
            <span>{project.role}</span>
          </div>
        )}
      </Card>
    </Link>
  );
}