import InvitationCard from '@/components/home/InvitationCard';
import HeroSection from '@/components/home/HeroSection';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="section-divider"></div>
          <h2 className="text-3xl font-bold text-white font-playfair mb-3">A Special Occasion</h2>
          <p className="text-gray-400">Celebrating a beautiful union</p>
        </div>
        <div className="flex justify-center">
          <InvitationCard />
        </div>
      </div>
    </div>
  );
}
