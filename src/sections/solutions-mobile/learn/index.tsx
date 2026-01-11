import { LearningAgentVideo } from "../../solutions/content/learning-agent-video";
import { BottomBar } from "../../solutions/shared/bottom-bar";
import { RightBar } from "../../solutions/shared/right-bar";
import { learningAgentData } from "../../solutions/content/learning-agent-data";

export function LearnMobile() {
  return (
    <div className="w-full space-y-6">
      {/* Title and Description */}
      <div className="text-left">
        <h3 className="font-heading text-lg text-foreground">
          Learning Agent
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          35% reduction in student drop-off.
        </p>
      </div>
      
      {/* Video Container without bento-square class - 16:9 aspect ratio */}
      <div className="w-full aspect-video overflow-hidden rounded-2xl">
        <LearningAgentVideo />
      </div>
      
      {/* Bottom Bar with tech stack */}
      <div className="bg-black border border-[#353739] rounded-2xl p-4">
        <BottomBar techStack={learningAgentData.techStack} />
      </div>
      
      {/* Right Bar with buttons */}
      <div className="w-full">
        <RightBar projectData={learningAgentData.projectData} />
      </div>
    </div>
  );
}