'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function ScrollIndicator({ className = '' }: { className?: string }) {
  const [isVisible, setIsVisible] = useState(true);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(!entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (indicatorRef.current) observer.observe(indicatorRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(indicatorRef.current, {
        y: 10,
        opacity: 0.3,
        duration: 1.5,
        ease: 'power2.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, indicatorRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={indicatorRef}
      className={`flex flex-col items-center gap-2 text-white/50 ${isVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500 ${className}`}
      aria-hidden="true"
    >
      <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-bounce"
      >
        <path d="M12 5v14M19 12l-7 7-7-7" />
      </svg>
    </div>
  );
}