'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';
import Image from 'next/image';

export function Bio() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bio-section', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.bio-highlight', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.bio-portrait', {
        y: 40,
        opacity: 0,
        duration: 1,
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
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-8">
            <div className="bio-section">
              <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight mb-6">
                About Emmanuel Okechukwu
              </h2>
              <p className="font-body text-lg text-white/70 leading-relaxed mb-8">
                I&apos;m a creative developer and beginner cyber security analyst based in Lagos,
                Nigeria. I build secure, beautiful web applications and SaaS platforms that
                solve real problems.
              </p>
              <div className="bio-highlight">
                <p className="font-mono text-sm text-accent mb-4 font-semibold">
                  Core Focus
                </p>
                <ul className="list-disc list-inside font-mono text-sm text-white/70 space-y-2">
                  <li>Web Application Development</li>
                  <li>SaaS Platform Architecture</li>
                  <li>Security Auditing & Hardening</li>
                  <li>Dashboard & Data Visualization</li>
                </ul>
              </div>
              <div className="bio-highlight mt-12">
                <p className="font-mono text-sm text-accent mb-4 font-semibold">
                  Location & Timezone
                </p>
                <p className="font-mono text-sm text-white/70">
                  Lagos, Nigeria • Africa/Lagos (UTC+1)
                </p>
              </div>
            </div>
          </div>
          <div className="md:col-span-4">
            <div className="bio-section">
              <h3 className="font-heading text-2xl font-light tracking-tight mb-6">
                Mission
              </h3>
              <p className="font-body text-base text-white/70 leading-relaxed">
                Building digital experiences that are secure by design and beautiful by
                nature.
              </p>
            </div>
            <div className="bio-portrait mt-12 relative aspect-[3/4] overflow-hidden rounded-lg bg-white/5 border border-white/10">
              <Image
                src="/assets/emmanuel-bg.webp"
                alt="Emmanuel Okechukwu - Full portrait"
                fill
                className="object-cover object-center scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
