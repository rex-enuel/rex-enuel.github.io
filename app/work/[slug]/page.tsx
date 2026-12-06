import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/case-study/Hero';
import { MediaGallery } from '@/components/case-study/MediaGallery';
import { NextPrev } from '@/components/case-study/NextPrev';
import { getProject, getProjectPaths } from '@/lib/projects';
import { Project } from '@/lib/types';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const paths = getProjectPaths();
  return paths.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | Emmanuel Okechukwu`,
    description: `${project.role} project for ${project.client || 'confidential client'} in ${project.location} (${project.year}). ${project.services.join(', ')}.`,
    openGraph: {
      title: project.title,
      description: `${project.role} project in ${project.location} (${project.year})`,
      images: project.images[0] ? [`https://emmanuelokechukwu.com${project.images[0]}`] : [],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-base text-white">
      <Header />
      <Hero project={project} />
      <MediaGallery images={project.images} />
      <NextPrev currentSlug={slug} />
      <Footer />
    </main>
  );
}