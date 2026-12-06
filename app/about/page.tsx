import { Bio, Skills, JuryBadge } from '@/components/about';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black">
      <Bio />
      <Skills />
      <JuryBadge />
    </main>
  );
}