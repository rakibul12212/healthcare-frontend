import HeroSection from "@/src/components/ui/Homepage/HeroSection/HeroSection";
import HowItWorks from "@/src/components/ui/Homepage/HowItWorks/HowItWorks";
import Specialist from "@/src/components/ui/Homepage/Specialist/Specialist";
import Stats from "@/src/components/ui/Homepage/Stats/Stats";
import TopRatedDoctors from "@/src/components/ui/Homepage/TopRatedDoctors/TopRatedDoctors";
import WhyUs from "@/src/components/ui/Homepage/WhyUs/WhyUs";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Specialist />
      <TopRatedDoctors />
      <WhyUs />
      <HowItWorks />
      <Stats />
    </>
  );
}
