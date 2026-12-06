'use client';

import { forwardRef, useRef, useImperativeHandle, type InputHTMLAttributes } from 'react';
import { gsap } from 'gsap';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label: string;
  onChange?: (checked: boolean) => void;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, checked, onChange, className = '', id, ...props }, ref) => {
    const checkboxRef = useRef<HTMLInputElement>(null);
    const checkmarkRef = useRef<HTMLSpanElement>(null);
    const checkboxId = id || label.toLowerCase().replace(/\s+/g, '-');

    useImperativeHandle(ref, () => checkboxRef.current as HTMLInputElement);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.checked);
    };

    const handleFocus = () => {
      if (checkmarkRef.current) {
        gsap.to(checkmarkRef.current, { scale: 1.1, duration: 0.2, ease: 'power2.out' });
      }
    };

    const handleBlur = () => {
      if (checkmarkRef.current) {
        gsap.to(checkmarkRef.current, { scale: 1, duration: 0.2, ease: 'power2.in' });
      }
    };

    return (
      <label className={`flex items-center gap-3 cursor-pointer ${className}`} htmlFor={checkboxId}>
        <div className="relative w-5 h-5 flex-shrink-0">
          <input
            ref={checkboxRef}
            type="checkbox"
            id={checkboxId}
            checked={checked}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className="absolute inset-0 opacity-0 cursor-pointer z-10"
            {...props}
          />
          <span
            ref={checkmarkRef}
            className={`absolute inset-0 border-2 rounded transition-all duration-200 flex items-center justify-center ${
              checked ? 'border-accent bg-accent' : 'border-white/30 bg-transparent'
            }`}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-black"
            >
              <path d="M3 6L5.5 8.5L9 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <span className="font-mono text-sm text-white/70 hover:text-white transition-colors">{label}</span>
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';