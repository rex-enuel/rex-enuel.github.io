'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { GreetingRotator } from './GreetingRotator';
import { ScrollIndicator } from './ScrollIndicator';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function Hero() {
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-greeting', { y: 60, opacity: 0, duration: 1, delay: 0.2 })
      .from('.hero-name', { y: 40, opacity: 0, duration: 0.8 }, '-=0.4')
      .from('.hero-role', { y: 30, opacity: 0, duration: 0.6 }, '-=0.3')
      .from('.hero-tagline', { y: 30, opacity: 0, duration: 0.6 }, '-=0.2')
      .from('.hero-location', { y: 30, opacity: 0, duration: 0.6 }, '-=0.1')
      .from('.hero-cta', { y: 30, opacity: 0, duration: 0.6 }, '-=0.2')
      .from('.hero-scroll', { y: 20, opacity: 0, duration: 0.6 }, '-=0.1')
      .from('.hero-bg-image', { scale: 1.1, opacity: 0, duration: 1.5, delay: 0.3 });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden">
      {/* Background portrait behind Emmanuel Okechukwu (dennissnellenberg.com style) */}
      <div className="absolute inset-0 z-0">
        <div
          className="hero-bg-image w-full h-full"
          style={{
            backgroundImage: 'url(/assets/emmanuel-bg.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 30%', /* Pulled back to show full face */
            filter: 'brightness(0.6) contrast(1.1)',
          }}
        />
      </div>
      <div className="relative z-10 max-w-7xl w-full text-center">
        <div className="relative h-32 md:h-48 mb-8">
          <GreetingRotator className="hero-greeting" />
        </div>
        <h1 className="hero-name font-heading text-5xl md:text-7xl lg:text-9xl font-light tracking-tight mb-6">
          Emmanuel Okechukwu
        </h1>
        <p className="hero-role font-mono text-lg md:text-xl text-accent mb-4">
          Cyber Security Analyst, Network Administrator, and AI Practitioner
        </p>
        <p className="hero-location font-mono text-sm md:text-base text-white/60 mb-8">
          Available globally
        </p>
        <p className="hero-tagline text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
          Building secure, beautiful web applications and SaaS platforms from Lagos.
        </p>
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact">
            <Button variant="primary" size="lg">Get in touch</Button>
          </Link>
          <Link href="/work">
            <Button variant="secondary" size="lg">View work</Button>
          </Link>
        </div>
        <ScrollIndicator className="hero-scroll mt-16" />
      </div>
    </section>
  );
}