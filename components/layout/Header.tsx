import Link from 'next/link';
import { LiveClock } from './LiveClock';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-sm bg-base/80 border-b border-white/5">
      <nav className="max-w-7xl mx-auto flex items-center justify-between" aria-label="Main navigation">
        <Link href="/" className="font-heading text-xl font-medium" aria-label="Emmanuel Okechukwu - Home">
          Emmanuel Okechukwu
        </Link>
        <ul className="hidden md:flex items-center gap-8 mx-auto">
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-mono text-xs text-white/70 hover:text-accent transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-accent after:transition-all hover:after:w-full"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <LiveClock />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}