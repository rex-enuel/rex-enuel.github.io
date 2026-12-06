'use client';

import { Button } from '@/components/ui/Button';
import { Project } from '@/lib/types';

export interface HeroProps {
  project: Project;
}

export function Hero({ project }: HeroProps) {
  const handleLiveClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <header className="pt-32 pb-16 px-6" role="banner">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16 items-start">
          {/* Title & Role */}
          <div className="md:col-span-2">
            <p className="font-mono text-xs text-muted uppercase tracking-wide mb-4">
              {project.role}
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
              {project.title}
            </h1>
          </div>

          {/* Meta & CTA */}
          <div className="space-y-8">
            <dl className="space-y-6 font-mono text-sm">
              <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3">
                <dt className="text-muted">Location</dt>
                <dd className="text-white">{project.location}</dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3">
                <dt className="text-muted">Year</dt>
                <dd className="text-white">{project.year}</dd>
              </div>
              {project.client && (
                <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3">
                  <dt className="text-muted">Client</dt>
                  <dd className="text-white">{project.client}</dd>
                </div>
              )}
              {project.credits && (
                <>
                  {project.credits.design && (
                    <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3">
                      <dt className="text-muted">Design</dt>
                      <dd className="text-white">{project.credits.design}</dd>
                    </div>
                  )}
                  {project.credits.development && (
                    <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3">
                      <dt className="text-muted">Development</dt>
                      <dd className="text-white">{project.credits.development}</dd>
                    </div>
                  )}
                </>
              )}
            </dl>

            {project.liveUrl && (
              <div className="pt-4 border-t border-white/5">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleLiveClick(project.liveUrl!)}
                  className="w-full sm:w-auto"
                >
                  View Live Project
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="ml-2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </Button>
              </div>
            )}

            {/* Services Tags */}
            <div className="flex flex-wrap gap-2">
              {project.services.map((service) => (
                <span
                  key={service}
                  className="font-mono text-xs px-3 py-1 bg-white/5 border border-white/10 rounded"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}