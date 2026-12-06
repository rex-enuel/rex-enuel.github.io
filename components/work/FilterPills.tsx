'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

type FilterType = 'all' | 'design' | 'development';

interface FilterPillsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'design', label: 'Design' },
  { value: 'development', label: 'Development' },
];

export function FilterPills({ activeFilter, onFilterChange }: FilterPillsProps) {
  const pillsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.filter-pill', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: pillsRef.current,
          start: 'top 90%',
        },
      });
    }, pillsRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pillsRef}
      className="flex flex-wrap gap-2 justify-center md:justify-start mb-10"
      role="group"
      aria-label="Project category filters"
    >
      {filters.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onFilterChange(value)}
          className={`filter-pill font-mono text-xs px-4 py-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base ${
            activeFilter === value
              ? 'bg-accent text-base font-medium shadow-[0_0_20px_#00ffff80]'
              : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
          }`}
          aria-pressed={activeFilter === value}
        >
          {label}
        </button>
      ))}
    </div>
  );
}