'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-title', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.cta-description', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.cta-buttons', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.4,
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
        <h2 className="cta-title font-heading text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6">
          Ready to build something great?
        </h2>
        <p className="cta-description text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
          I&apos;m currently available for freelance projects, full-time roles, and collaborations.
          Let&apos;s create something remarkable together.
        </p>
        <div className="cta-buttons flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact">
            <Button variant="primary" size="lg">
              Get in touch
            </Button>
          </Link>
          <Link href="/work">
            <Button variant="secondary" size="lg">
              View work
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}