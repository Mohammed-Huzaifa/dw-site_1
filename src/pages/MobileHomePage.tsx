import { MobileHome } from "@/sections/home-mobile";
import { AboutUsMobile } from "@/sections/about-us-mobile";
import { SolutionsMobile } from "@/sections/solutions-mobile"; 
import { WhyUsMobile } from "@/sections/why-us-mobile";
import { MobileFooter } from "@/sections/footer-mobile";
import { Sidebar } from "@/components/navigation/sidebar/sidebar";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";

export function MobileHomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      {/* Global Progressive Blur at top of screen */}
      <ProgressiveBlur
        direction="top"
        className="fixed top-0 left-0 w-full h-32 z-40 pointer-events-none"
        blurIntensity={1}
      />
      
      {/* Add the existing Sidebar component */}
      <Sidebar />
      
      {/* Mobile Home Section */}
      <MobileHome />
      
      {/* Mobile How I Work Section */}
      <AboutUsMobile />
      
      {/* Mobile Case Studies Section */}
      <SolutionsMobile />

      {/* Mobile About Me Section */}
      <WhyUsMobile />

      {/* Mobile Footer Section */}
      <MobileFooter />
    </div>
  );
}