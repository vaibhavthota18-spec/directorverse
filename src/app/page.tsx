import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import UniverseCarousel from '@/components/UniverseCarousel';
import TrendingSection from '@/components/TrendingSection';
import QuoteSection from '@/components/QuoteSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <UniverseCarousel />
      <TrendingSection />
      <QuoteSection />
      <Footer />
    </main>
  );
}
