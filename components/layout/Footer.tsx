import Link from 'next/link';
import { SOCIAL_LINKS, EDITION_YEAR, BUSINESS_NAME, BUSINESS_COUNTRY, TIMEZONE } from '@/lib/constants';
import { LiveClock } from './LiveClock';

export function Footer() {
  return (
    <footer className="px-6 py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-muted">{EDITION_YEAR} © Edition</span>
            <LiveClock />
          </div>
          <div className="flex items-center gap-6">
            {SOCIAL_LINKS.map(social => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-accent transition-colors"
                aria-label={social.name}
              >
                {/* SVG icons would go here */}
                <span className="font-mono text-xs">{social.name}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="pt-8 border-t border-white/5">
          <p className="font-mono text-xs text-muted text-center">
            © {EDITION_YEAR} {BUSINESS_NAME} • {BUSINESS_COUNTRY} • {TIMEZONE}
          </p>
        </div>
      </div>
    </footer>
  );
}