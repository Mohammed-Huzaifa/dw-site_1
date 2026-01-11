import { LearnMobile } from './learn';
import { RecruitMobile } from './recruit';

export function SolutionsMobile() {
  return (
    <section 
      id="solutions-mobile" 
      className="w-full px-2.5 mt-12"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-8">
          <h2 className="font-body text-lg font-light text-foreground mb-4">
            SOLUTIONS
          </h2>
          <p className="font-heading text-3xl text-foreground">
            Curated Work
          </p>
        </div>
        
        {/* Design Case Study */}
        <div className="mb-10">
          <RecruitMobile />
        </div>
        
        {/* Advertising Case Study */}
        <div>
          <LearnMobile />
        </div>
      </div>
    </section>
  );
}