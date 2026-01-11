import { RecruitmentAgentVideo } from "../../solutions/content/recruitment-agent-video";
import { BottomBar } from "../../solutions/shared/bottom-bar";
import { RightBar } from "../../solutions/shared/right-bar";
import { recruitmentAgentData } from "../../solutions/content/recruitment-agent-data";

export function RecruitMobile() {
  return (
    <div className="w-full space-y-6">
      {/* Title and Description */}
      <div className="text-left">
        <h3 className="font-heading text-lg text-foreground">
          Recruitment Agent
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          40% faster time-to-hire.
        </p>
      </div>
      
      {/* Video Container without bento-square class - 16:9 aspect ratio */}
      <div className="w-full aspect-video overflow-hidden rounded-2xl">
        <RecruitmentAgentVideo />
      </div>
      
      {/* Bottom Bar with tech stack */}
      <div className="bg-black border border-[#353739] rounded-2xl p-4">
        <BottomBar techStack={recruitmentAgentData.techStack} />
      </div>
      
      {/* Right Bar with buttons */}
      <div className="w-full">
        <RightBar projectData={recruitmentAgentData.projectData} />
      </div>
    </div>
  );
}