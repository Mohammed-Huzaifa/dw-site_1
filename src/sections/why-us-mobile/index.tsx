import { AchievementCard } from '../why-us/achievement-card';
import { ProfileSection } from '../why-us/profile-section';
import { AvailabilityCard } from '../why-us/availability-card';

export function WhyUsMobile() {
  return (
    <section 
      id="why-us-mobile" 
      className="w-full px-2.5 mt-12 py-32"
    >
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Profile Section */}
        <div className="w-full mb-4">
          <ProfileSection />
        </div>
        
        {/* Top row: 2 achievement cards */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <AchievementCard 
            title={<>Full Life<br />Cycle<br />Service</>}
            description="From Pilot to Scale"
          />
          <AchievementCard 
            title={<>Future<br />Proof<br />Agents</>}
            description="Uses the Latest LLMs"
          />
        </div>

        {/* Bottom row: 1 achievement card */}
        <div className="grid grid-cols-1 mb-4">
          <AchievementCard 
            title={<>Agile Delivery <br/> Fast Deployment</>}
            description="Rapid Time to Value"
          />
        </div>

        

        {/* Feature Cards - stacked on small screens, side by side on 663px+ */}
        {/* <div className="grid grid-cols-1 [@media(min-width:663px)]:grid-cols-2 gap-4 mb-4">
          <FeatureCard 
            icon={rocketIcon} 
            text={<>Prototype to <br className="[@media(min-width:477px)]:hidden" />Production</>}
            altText="Prototype to Production"
            variant="text-right-icon-left"
          />
          <FeatureCard 
            icon={zapIcon} 
            text={<>Scalable <br className="[@media(min-width:477px)]:hidden" />Solutions</>}
            altText="Scalable solutions"
            variant="text-left-icon-right"
          />
        </div> */}

        {/* Simple Text Card */}
        <div className="w-full mb-4">
          <AvailabilityCard />
        </div>

      </div>
    </section>
  );
}