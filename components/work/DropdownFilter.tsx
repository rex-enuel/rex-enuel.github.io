'use client';

import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Select } from '@/components/ui/Select';

interface DropdownFilterProps {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function DropdownFilter({ label, options, value, onChange, placeholder }: DropdownFilterProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from(dropdownRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: dropdownRef.current,
          start: 'top 90%',
        },
      });
    }, dropdownRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  const allOptions = [
    { value: '', label: placeholder || `All ${label}` },
    ...options,
  ];

  return (
    <div
      ref={dropdownRef}
      className="w-full sm:w-48"
    >
      <Select
        label={label}
        options={allOptions}
        value={value}
        onChange={handleChange}
        className="text-sm"
      />
    </div>
  );
}