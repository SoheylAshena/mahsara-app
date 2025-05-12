import FeaturesList from "@/features/HomePage/components/FeaturesList";
import HeroSection from "@/features/HomePage/components/HeroSection";

const HomePage: React.FC = () => {
  return (
    <main className="bg-background min-h-screen w-full p-5 pt-20">
      <HeroSection />
      <FeaturesList />
    </main>
  );
};

export default HomePage;
