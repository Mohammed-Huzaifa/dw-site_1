import { useState, useEffect } from 'react';
import { SimpleTextCard } from './simple-text-card';
import { AchievementCard } from './achievement-card';
import { TrustIndicator } from './trust-indicator';
import { QuoteCard } from './quote-card';
import { ExperienceSection } from './experience-section';
import { ProfileSection } from './profile-section';
import { FeatureCard } from './feature-card';
import { AvailabilityCard } from './availability-card';

// Import SVG assets
import zapIcon from '../../assets/zapIcon.svg';
import rocketIcon from '../../assets/rocketIcon.svg';

export function WhyUs() {
  const [isLargeScreen, setIsLargeScreen] = useState(true);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1381);
    };

    // Check initial size
    checkScreenSize();

    // Add resize listener
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  if (isLargeScreen) {
    // Original 5x6 bento grid layout for screens >= 1381px
    return (
      <section 
        id="why-us" 
        className="py-32 px-6 md:px-12 lg:px-16"
      >
        <div className="w-full max-w-7xl mx-auto">
          {/* 5x6 Bento Grid */}
          <div className="grid grid-cols-4 gap-4">

            {/* Column 1, Row 1 - Streamline Processes */}
            <SimpleTextCard text="Proven Processes" />

            {/* Column 2, Rows 1-2 - AI Forge */}
            <AchievementCard 
              title={<>Agile Delivery<br />Fast<br />Deployment</>}
              description="Rapid Time to Value"
              className="row-span-2"
            />

            {/* Column 3, Rows 1-2 - AI Patent */}
            <AchievementCard 
              title={<>Future<br />Proof<br />Agents</>}
              description="Uses the Latest LLMS"
              className="row-span-2"
            />

            {/* Column 4, Rows 1-2 - Sky Labs */}
            <AchievementCard 
              title={<>Full<br />Life Cycle<br />Service</>}
              description="From Pilot to Scale"
              className="row-span-2"
            />

            {/* Column 5, Rows 1-3 - Business-First Tech Leader
            <QuoteCard /> */}

            {/* Column 1, Row 2 - Trusted by AccuraCast */}
            <TrustIndicator />

            {/* Column 1, Rows 3-6 - Experience
            <ExperienceSection /> */}

            {/* Columns 2-4, Rows 3-5 - Image and Bio */}
            <ProfileSection />

            {/* Columns 2-4, Row 6 - Accepting 2 new clients */}
            <AvailabilityCard />

          </div>
        </div>
      </section>
    );
  }

  // Compact layout for screens < 1381px
  return (
    <section 
      id="about-me" 
      className="py-20 px-6 md:px-12 lg:px-16"
    >
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-col gap-4">
          
          <div className="grid grid-cols-3 gap-4">
            <AchievementCard 
              title={<>Agile Delivery<br />Fast<br />Deployment</>}
              description="Rapid Time to Value"
            />

            <AchievementCard 
              title={<>Future<br />Proof<br />Agents</>}
              description="Uses the Latest LLMS"
            />

            <AchievementCard 
              title={<>Full<br />Life Cycle<br />Service</>}
              description="From Pilot to Scale"
            />
          </div>

          {/* Row 2: ProfileSection */}
          <div className="w-full">
            <ProfileSection />
          </div>

          {/* Row 4: Complex 2x3 grid */}
          <div className="grid grid-cols-3 grid-rows-2 gap-4">
            {/* Column 1, Row 1 */}
            <div className="col-start-1 row-start-1">
              <SimpleTextCard text="Proven Processes" />
            </div>
            
            {/* Column 1, Row 2 */}
            <div className="col-start-1 row-start-2">
              <TrustIndicator />
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
}