import HeroSection from "../components/Home/HeroSection";
import FeaturesSection from "../components/Home/FeaturesSection";
import HowItWorksSection from "../components/Home/HowItWorksSection";
import SecuritySection from "../components/Home/SecuritySection";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        {" "}
        {/* Allows main content to grow */}
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <SecuritySection />
      </main>
    </div>
  );
};

export default Home;
