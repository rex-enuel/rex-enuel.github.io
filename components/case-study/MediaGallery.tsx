'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export interface MediaGalleryProps {
  images: string[];
}

export function MediaGallery({ images }: MediaGalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-item', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: galleryRef.current,
          start: 'top 85%',
        },
      });
    }, galleryRef);

    return () => ctx.revert();
  }, []);

  if (!images.length) {
    return null;
  }

  return (
    <section className="px-6 pb-16" aria-label="Project media gallery">
      <div className="max-w-7xl mx-auto">
        <div
          ref={galleryRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          role="list"
          aria-label="Project images"
        >
          {images.map((image, index) => (
            <figure
              key={image}
              className="gallery-item relative aspect-[4/3] overflow-hidden rounded-lg"
              role="listitem"
            >
              <Image
                src={image}
                alt={`Project screenshot ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 ease-out hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}