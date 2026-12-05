'use client';

import { forwardRef, useRef, useImperativeHandle, type HTMLAttributes } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  image?: string;
  title: string;
  subtitle?: string;
  variant?: 'featured' | 'list';
  href?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ image, title, subtitle, variant = 'featured', href, className = '', children, ...props }, ref) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);

    useImperativeHandle(ref, () => cardRef.current as HTMLDivElement);

    const handleMouseEnter = () => {
      gsap.to(cardRef.current, { y: -8, scale: 1.02, duration: 0.3, ease: 'power2.out' });
      if (imgRef.current) gsap.to(imgRef.current, { scale: 1.05, duration: 0.5, ease: 'power2.out' });
    };
    const handleMouseLeave = () => {
      gsap.to(cardRef.current, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
      if (imgRef.current) gsap.to(imgRef.current, { scale: 1, duration: 0.5, ease: 'power2.out' });
    };

    const content = (
      <div
        ref={cardRef}
        className={`relative group overflow-hidden transition-all duration-300 ${variant === 'featured' ? 'aspect-[4/3]' : 'flex items-center gap-4'} ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {image && variant === 'featured' && (
          <div className="absolute inset-0 z-0">
            <Image
              ref={imgRef}
              src={image}
              alt=""
              fill
              className="object-cover transition-transform duration-500 ease-out"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-base/90 to-transparent z-10" />
          </div>
        )}
        <div className={`relative z-20 ${variant === 'featured' ? 'absolute bottom-0 left-0 right-0 p-6' : 'flex-1'}`}>
          <h3 className="font-heading text-xl font-medium">{title}</h3>
          {subtitle && <p className="font-mono text-xs text-muted mt-1">{subtitle}</p>}
          {children}
        </div>
      </div>
    );

    if (href) {
      return <a href={href}>{content}</a>;
    }
    return <div>{content}</div>;
  }
);

Card.displayName = 'Card';