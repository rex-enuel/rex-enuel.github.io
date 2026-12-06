'use client';

import { PageTransition } from './PageTransition';

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}