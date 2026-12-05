import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Emmanuel Okechukwu Portfolio',
  description: 'A modern, performant portfolio website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}