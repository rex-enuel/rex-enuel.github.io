'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';
import { SOCIAL_LINKS, CONTACT_EMAIL, CONTACT_PHONE, BUSINESS_NAME, BUSINESS_COUNTRY, TIMEZONE } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

export function ContactInfo() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-info-item', {
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 py-24 md:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight mb-12">
              Let&apos;s Work Together
            </h2>
            <p className="font-body text-lg text-white/70 leading-relaxed mb-12">
              Have a project in mind? I&apos;m always open to discussing new opportunities,
              whether it&apos;s a web application, SaaS platform, or a security audit.
            </p>

            <div className="space-y-8">
              <div className="contact-info-item">
                <p className="font-mono text-xs text-accent mb-2">Email</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-body text-lg text-white hover:text-accent transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div className="contact-info-item">
                <p className="font-mono text-xs text-accent mb-2">Phone</p>
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="font-body text-lg text-white hover:text-accent transition-colors">
                  {CONTACT_PHONE}
                </a>
              </div>
              <div className="contact-info-item">
                <p className="font-mono text-xs text-accent mb-2">Location</p>
                <p className="font-body text-lg text-white/70">{BUSINESS_COUNTRY}</p>
              </div>
              <div className="contact-info-item">
                <p className="font-mono text-xs text-accent mb-2">Timezone</p>
                <p className="font-body text-lg text-white/70">{TIMEZONE} (UTC+1)</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-2xl font-light tracking-tight mb-8">
              Follow My Work
            </h3>
            <div className="flex flex-wrap gap-4 mb-12">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-item w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:border-accent hover:bg-white/10 transition-all duration-300"
                  aria-label={social.name}
                >
                  <span className="font-mono text-xl text-white/70 hover:text-accent transition-colors">
                    {social.name.charAt(0)}
                  </span>
                </a>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10">
              <p className="font-mono text-xs text-white/50 mb-4">Available for</p>
              <div className="flex flex-wrap gap-3">
                <span className="font-mono text-xs text-white/70 px-3 py-2 bg-white/5 border border-white/10 rounded-full">
                  Freelance Projects
                </span>
                <span className="font-mono text-xs text-white/70 px-3 py-2 bg-white/5 border border-white/10 rounded-full">
                  Contract Work
                </span>
                <span className="font-mono text-xs text-white/70 px-3 py-2 bg-white/5 border border-white/10 rounded-full">
                  Security Audits
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}