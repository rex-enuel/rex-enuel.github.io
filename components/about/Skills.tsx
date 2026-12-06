'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';

const CREATIVE_DEV_SKILLS = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'GSAP',
  'Framer Motion',
  'NextAuth',
  'Vercel',
];

const CYBER_SECURITY_SKILLS = [
  'Security Auditing',
  'Web Application Penetration Testing',
  'Network Security',
  'Vulnerability Assessment',
  'Secure Coding Practices',
  'OWASP Top 10',
  'SSL/TLS Configuration',
  'Security Headers',
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skills-section', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.skill-category', {
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.15,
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
        <div className="skills-section">
          <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight mb-16">
            Skills & Expertise
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="skill-category">
              <h3 className="font-heading text-2xl font-light tracking-tight text-accent mb-8">
                Creative Development
              </h3>
              <div className="flex flex-wrap gap-4">
                {CREATIVE_DEV_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs text-white/70 px-3 py-2 bg-white/5 border border-white/10 rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-category">
              <h3 className="font-heading text-2xl font-light tracking-tight text-accent mb-8">
                Cyber Security
              </h3>
              <div className="flex flex-wrap gap-4">
                {CYBER_SECURITY_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs text-white/70 px-3 py-2 bg-white/5 border border-white/10 rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
