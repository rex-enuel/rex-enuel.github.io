'use client';

import { forwardRef, useRef, useImperativeHandle, type SelectHTMLAttributes } from 'react';
import { gsap } from 'gsap';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = '', id, ...props }, ref) => {
    const selectRef = useRef<HTMLSelectElement>(null);
    const lineRef = useRef<HTMLSpanElement>(null);
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

    useImperativeHandle(ref, () => selectRef.current as HTMLSelectElement);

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
          <label htmlFor={selectId} className="block font-mono text-xs text-muted mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={selectRef}
            id={selectId}
            className={`w-full bg-transparent border-none outline-none text-white appearance-none px-0 py-3 font-sans text-base ${error ? 'border-b-2 border-destructive' : 'border-b-2 border-muted/30'} ${className}`}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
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

Select.displayName = 'Select';