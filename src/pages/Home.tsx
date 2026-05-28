import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import OverviewSection from '../components/OverviewSection';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gol-light">
      <Header />
      <main>
        <Hero />
        <OverviewSection />
        <Features />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}