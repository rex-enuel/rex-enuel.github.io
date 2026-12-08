'use client';

import { useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const ropeRef = useRef<HTMLDivElement>(null);
  const bulbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark, mounted]);

  const handleToggle = () => {
    setIsDark(prev => !prev);
  };

  useGSAP(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      gsap.set(ropeRef.current, { y: isDark ? 0 : -40 });
      gsap.set(bulbRef.current, { opacity: isDark ? 0.3 : 1, scale: isDark ? 0.9 : 1 });
    }, toggleRef);
    return () => ctx.revert();
  }, [isDark, mounted]);

  if (!mounted) {
    return (
      <button
        ref={toggleRef}
        className="relative w-20 h-24"
        aria-label="Theme toggle"
        disabled
      >
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-16 bg-white/10 rounded-b-full" />
        <div className="absolute left-1/2 bottom-2 -translate-x-1/2 w-6 h-6 bg-white/20 rounded-full" />
      </button>
    );
  }

  return (
    <button
      ref={toggleRef}
      onClick={handleToggle}
      className="relative w-20 h-24 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={!isDark}
    >
      {/* Pull rope */}
      <div
        ref={ropeRef}
        className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-16 bg-white/20 rounded-b-full transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)]"
        style={{ transformOrigin: 'center top' }}
      />

      {/* Light bulb / Switch mechanism */}
      <div
        ref={bulbRef}
        className="absolute left-1/2 bottom-2 -translate-x-1/2 w-6 h-6 rounded-full transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)]"
        style={{
          backgroundColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,255,255,0.8)',
          boxShadow: isDark ? 'none' : '0 0 20px rgba(0,255,255,0.6), 0 0 40px rgba(0,255,255,0.3)',
        }}
      >
        {/* Filament/Inner glow */}
        <div className="absolute inset-1 rounded-full" style={{
          backgroundColor: isDark ? 'transparent' : 'rgba(0,255,255,0.4)',
          borderRadius: '50%',
        }} />
      </div>

      {/* Labels */}
      <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 whitespace-nowrap opacity-0 pointer-events-none transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
        <span className="font-mono text-xs text-white/60">
          {isDark ? 'Light mode' : 'Dark mode'}
        </span>
      </div>
    </button>
  );
}