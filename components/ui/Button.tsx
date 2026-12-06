'use client';

import { forwardRef, useRef, useImperativeHandle, type ButtonHTMLAttributes } from 'react';
import { gsap } from 'gsap';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = 'primary', size = 'md', magnetic = true, className = '', style, onMouseEnter, onMouseLeave, onMouseMove, ...props }, ref) => {
    const btnRef = useRef<HTMLButtonElement>(null);

    useImperativeHandle(ref, () => btnRef.current as HTMLButtonElement);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (magnetic) {
        const rect = btnRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btnRef.current, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
      }
      onMouseMove?.(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (magnetic) {
        gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
      }
      onMouseLeave?.(e);
    };

    const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4',
  };

  const base = `relative inline-flex items-center justify-center font-mono ${sizes[size]} transition-colors duration-300`;
    const variants = {
      primary: 'bg-accent text-base hover:bg-accent/80',
      secondary: 'border border-accent text-accent hover:bg-accent/10',
      ghost: 'text-white/70 hover:text-accent',
    };

    return (
      <button
        ref={btnRef}
        className={`${base} ${variants[variant]} ${className}`}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={onMouseEnter}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';