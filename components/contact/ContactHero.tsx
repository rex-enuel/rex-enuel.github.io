'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';
import { ScrollIndicator } from '@/components/home/ScrollIndicator';

export function ContactHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.contact-hero-greeting', { y: 60, opacity: 0, duration: 1, delay: 0.2 })
        .from('.contact-hero-title', { y: 40, opacity: 0, duration: 0.8 }, '-=0.4')
        .from('.contact-hero-tagline', { y: 30, opacity: 0, duration: 0.6 }, '-=0.3')
        .from('.contact-hero-scroll', { y: 20, opacity: 0, duration: 0.6 }, '-=0.1');
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden">
      <div className="relative z-10 max-w-7xl w-full text-center">
        <div className="relative h-32 md:h-48 mb-8">
          <span className="contact-hero-greeting font-mono text-sm text-accent">Get in Touch</span>
        </div>
        <h1 className="contact-hero-title font-heading text-5xl md:text-7xl lg:text-9xl font-light tracking-tight mb-6 text-accent">
          Contact
        </h1>
        <p className="contact-hero-tagline text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
          Ready to start a project? Have questions about my work? I&apos;d love to hear from you.
        </p>
        <ScrollIndicator className="contact-hero-scroll mt-16" />
      </div>
    </section>
  );
}