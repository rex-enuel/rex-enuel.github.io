'use client';

import { forwardRef, useRef, useImperativeHandle, type InputHTMLAttributes } from 'react';
import { gsap } from 'gsap';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const lineRef = useRef<HTMLSpanElement>(null);
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const handleFocus = () => {
      if (lineRef.current) {
        gsap.fromTo(lineRef.current, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.3, ease: 'power2.out' });
      }
    };
    const handleBlur = () => {
      if (lineRef.current) {
        gsap.to(lineRef.current, { scaleX: 0, duration: 0.3, ease: 'power2.in', transformOrigin: 'right center' });
      }
    };

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block font-mono text-xs text-muted mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={inputRef}
            id={inputId}
            className={`w-full bg-transparent border-none outline-none text-white placeholder:text-muted/50 px-0 py-3 font-sans text-base ${error ? 'border-b-2 border-destructive' : 'border-b-2 border-muted/30'} ${className}`}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />
          <span
            ref={lineRef}
            className={`absolute bottom-0 left-0 h-0.5 w-full transform origin-left transition-transform duration-300 ${error ? 'bg-destructive' : 'bg-accent'}`}
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        {error && <p className="font-mono text-xs text-destructive mt-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';