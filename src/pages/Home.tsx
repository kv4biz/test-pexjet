import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AdvancedSearch from '../components/AdvancedSearch';
import FleetPreview from '../components/FleetPreview';
import EmptyLegDeals from '../components/EmptyLegDeals';
import MembershipBanner from '../components/MembershipBanner';
import BlogTeaser from '../components/BlogTeaser';
import Testimonials from '../components/Testimonials';
import NewsletterCTA from '../components/NewsletterCTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Navbar />
      <main>
        <HeroSection />
        <AdvancedSearch />
        <FleetPreview />
        <EmptyLegDeals />
        <MembershipBanner />
        <BlogTeaser />
        <Testimonials />
        <NewsletterCTA />
      </main>
      <Footer />
    </div>
  );
}
