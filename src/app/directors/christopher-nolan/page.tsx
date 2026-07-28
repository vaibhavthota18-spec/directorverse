import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import DirectorHero from '@/components/DirectorHero';
import DirectorFilmography from '@/components/DirectorFilmography';
import Footer from '@/components/Footer';
import { nolanDetail } from '@/data/director-detail';

export const metadata: Metadata = {
  title: 'Christopher Nolan — DirectorVerse',
  description:
    'Explore Christopher Nolan\u0027s complete filmography, awards, and cinematic universe on DirectorVerse.',
};

export default function ChristopherNolanPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <DirectorHero director={nolanDetail} />
      <DirectorFilmography director={nolanDetail} />
      <Footer />
    </main>
  );
}
