import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { WorkPreview } from '@/components/home/WorkPreview';
import { CTA } from '@/components/home/CTA';

export default function Home() {
  return (
    <main className="min-h-screen bg-base text-white">
      <Header />
      <Hero />
      <WorkPreview />
      <CTA />
      <Footer />
    </main>
  );
}