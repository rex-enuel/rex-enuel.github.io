'use client';

import { useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Checkbox } from '@/components/ui/Checkbox';
import { SERVICE_OPTIONS } from '@/lib/constants';

type Step = 1 | 2 | 3 | 4 | 5;

interface FormData {
  name: string;
  email: string;
  organization: string;
  services: string[];
  message: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  organization: '',
  services: [],
  message: '',
};

export function ContactForm() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const steps: { key: Step; label: string }[] = [
    { key: 1, label: 'Name' },
    { key: 2, label: 'Email' },
    { key: 3, label: 'Organization' },
    { key: 4, label: 'Services' },
    { key: 5, label: 'Message' },
  ];

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-form-step', {
        y: 30,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
      });

      gsap.from('.contact-form-container', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, [step]);

  const validateStep = (): boolean => {
    switch (step) {
      case 1:
        return formData.name.trim().length > 0;
      case 2:
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
      case 3:
        return true; // Optional
      case 4:
        return formData.services.length > 0;
      case 5:
        return formData.message.trim().length > 0;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep() && step < 5) {
      setStep((prev) => (prev + 1) as Step);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as Step);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/your-form-id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData(initialFormData);
        setStep(1);
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="contact-form-step">
            <label htmlFor="name" className="font-mono text-xs text-accent mb-2 block">
              Your Name
            </label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Emmanuel Okechukwu"
              autoFocus
            />
          </div>
        );
      case 2:
        return (
          <div className="contact-form-step">
            <label htmlFor="email" className="font-mono text-xs text-accent mb-2 block">
              Email Address
            </label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="emmanuel@example.com"
              autoFocus
            />
          </div>
        );
      case 3:
        return (
          <div className="contact-form-step">
            <label htmlFor="organization" className="font-mono text-xs text-accent mb-2 block">
              Organization (Optional)
            </label>
            <Input
              id="organization"
              type="text"
              value={formData.organization}
              onChange={(e) => handleChange('organization', e.target.value)}
              placeholder="Company or Project Name"
              autoFocus
            />
          </div>
        );
      case 4:
        return (
          <div className="contact-form-step">
            <label className="font-mono text-xs text-accent mb-4 block">
              Services Needed
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {SERVICE_OPTIONS.map((option) => (
                <Checkbox
                  key={option.value}
                  label={option.label}
                  checked={formData.services.includes(option.value)}
                  onChange={(checked) =>
                    handleChange(
                      'services',
                      checked
                        ? [...formData.services, option.value]
                        : formData.services.filter((s) => s !== option.value)
                    )
                  }
                />
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="contact-form-step">
            <label htmlFor="message" className="font-mono text-xs text-accent mb-2 block">
              Message
            </label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Tell me about your project..."
              rows={6}
              autoFocus
            />
          </div>
        );
      default:
        return null;
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="contact-form-step text-center py-12" ref={stepRef}>
        <div className="font-heading text-3xl font-light text-accent mb-4">Message Sent</div>
        <p className="font-body text-white/70 mb-8">Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
        <Button variant="secondary" onClick={() => setSubmitStatus('idle')}>
          Send Another
        </Button>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="contact-form-container w-full max-w-md mx-auto">
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12">
        <form ref={formRef} onSubmit={handleSubmit} className="w-full">
          <div className="flex items-center justify-between mb-8 font-mono text-xs text-white/50">
            {steps.map((s) => (
              <span
                key={s.key}
                className={`px-3 py-1 rounded-full transition-colors ${
                  s.key === step
                    ? 'bg-accent text-black font-medium'
                    : s.key < step
                    ? 'bg-white/10 text-white/70'
                    : 'bg-white/5 text-white/30'
                }`}
              >
                {s.label}
              </span>
            ))}
          </div>

          <div ref={stepRef} className="mb-8">
            {renderStep()}
          </div>

          <div className="flex justify-between">
            {step > 1 && (
              <Button type="button" variant="ghost" onClick={handleBack}>
                Back
              </Button>
            )}
            {step < 5 ? (
              <Button type="button" variant="primary" onClick={handleNext} disabled={!validateStep() || isSubmitting}>
                Next
              </Button>
            ) : (
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            )}
          </div>

          {submitStatus === 'error' && (
            <p className="font-mono text-xs text-red-400 mt-4 text-center">
              Failed to send message. Please try again.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}