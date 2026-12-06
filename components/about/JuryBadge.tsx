'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';

export function JuryBadge() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.jury-badge', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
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
      <div className="max-w-7xl mx-auto text-center">
        <div className="jury-badge">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/5 border border-white/10 rounded-full">
            <span className="font-heading text-xl text-accent font-medium">Awwwards</span>
            <span className="font-mono text-xs text-white/70">
              Jury Member · 2026
            </span>
          </div>
          <p className="font-body text-sm text-white/50 mt-4">
            Recognized by the international design community for excellence in creative
            development and digital craftsmanship.
          </p>
        </div>
      </div>
    </section>
  );
}
