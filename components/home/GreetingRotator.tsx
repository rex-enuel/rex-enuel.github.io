'use client';

import { useEffect, useRef, useState } from 'react';
import { GREETINGS } from '@/lib/constants';

export function GreetingRotator({ className = '' }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setIndex(i => (i + 1) % GREETINGS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <div ref={ref} className={`font-heading text-4xl md:text-6xl lg:text-8xl font-light tracking-tight ${className}`}>
      {GREETINGS.map((greeting, i) => (
        <div
          key={greeting.lang}
          className={`absolute inset-0 transition-all duration-500 ${i === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
        >
          {greeting.text}
        </div>
      ))}
    </div>
  );
}