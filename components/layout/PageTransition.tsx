'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isEntering, setIsEntering] = useState(true);
  const transitionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleRouteChange = async () => {
      setIsTransitioning(true);
      setIsEntering(false);

      // Wait for exit animation
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Force re-render with new content
      setIsEntering(true);

      // Wait for enter animation
      await new Promise((resolve) => setTimeout(resolve, 500));

      setIsTransitioning(false);
    };

    handleRouteChange();
  }, [pathname]);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      if (!isTransitioning) return;

      const bar = transitionRef.current;
      const content = contentRef.current;

      if (!isEntering) {
        // Exit animation - bar wipe top to bottom
        gsap.to(bar, {
          height: '100%',
          duration: 0.5,
          ease: 'power3.inOut',
        });
        gsap.to(content, {
          opacity: 0,
          duration: 0.3,
          ease: 'power3.inOut',
        });
      } else {
        // Enter animation - bar wipe bottom to top (reverse)
        gsap.set(bar, { height: '100%', top: 0 });
        gsap.set(content, { opacity: 0 });

        gsap.to(bar, {
          height: '0%',
          duration: 0.5,
          ease: 'power3.inOut',
        });
        gsap.to(content, {
          opacity: 1,
          duration: 0.3,
          delay: 0.2,
          ease: 'power3.inOut',
        });
      }
    }, transitionRef);
    return () => ctx.revert();
  }, [isTransitioning, isEntering]);

  return (
    <>
      <div
        ref={transitionRef}
        className="fixed inset-0 bg-accent z-[100] pointer-events-none"
        style={{ height: isEntering ? '0%' : '0%' }}
        aria-hidden="true"
      />
      <div ref={contentRef} style={{ opacity: isTransitioning && !isEntering ? 0 : 1 }}>
        {children}
      </div>
    </>
  );
}