'use client';

import { forwardRef, useRef, useImperativeHandle, type TextareaHTMLAttributes } from 'react';
import { gsap } from 'gsap';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const lineRef = useRef<HTMLSpanElement>(null);
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

    useImperativeHandle(ref, () => textareaRef.current as HTMLTextAreaElement);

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
          <label htmlFor={textareaId} className="block font-mono text-xs text-muted mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          <textarea
            ref={textareaRef}
            id={textareaId}
            className={`w-full bg-transparent border-none outline-none text-white placeholder:text-muted/50 px-0 py-3 font-sans text-base resize-none min-h-[100px] ${error ? 'border-b-2 border-destructive' : 'border-b-2 border-muted/30'} ${className}`}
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

Textarea.displayName = 'Textarea';