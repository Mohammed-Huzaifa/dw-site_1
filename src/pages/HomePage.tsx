import { NavBar } from "@/components/navigation/nav-bar";
import { SEO } from "@/components/seo/SEO";
// import { getPersonStructuredData, getWebSiteStructuredData } from "@/utils/structured-data";
import { Home } from "@/sections/home";
import { AboutUs } from "@/sections/about-us";
import { Solutions } from "@/sections/solutions";
import { WhyUs } from "@/sections/why-us";
import { Footer } from "@/sections/footer";
import Introduction from "@/sections/intro";
import { useSectionTracker } from "@/hooks/useSectionTracker";

export function HomePage() {
  useSectionTracker();

  // Combine structured data
  // const structuredData = {
  //   "@context": "https://schema.org",
  //   "@graph": [
  //     getPersonStructuredData(),
  //     getWebSiteStructuredData()
  //   ]
  // };

  return (
    <>
      <SEO 
        title="DigiWorks AI | The Future of Business"
        description="Deploy specialized AI Coworkers that integrate seamlessly to launch and scale intelligent automation enterprise-wide."
        url="https://www.digiworks.ai"
        // jsonLd={structuredData}
      />
      <div className="flex min-h-svh flex-col">
        <NavBar />
        <main className="w-full max-w-[1550px] mx-auto">
          <Home />
          <Introduction />
          <AboutUs />
          <Solutions />
          <WhyUs />
          <Footer />
        </main>
      </div>
    </>
  );
}