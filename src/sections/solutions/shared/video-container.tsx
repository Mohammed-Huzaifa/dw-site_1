import { RecruitmentAgentVideo } from "../content/recruitment-agent-video";
import { LearningAgentVideo } from "../content/learning-agent-video";

interface VideoContainerProps {
  activeVideo: 'recruit' | 'learn';
}

export function VideoContainer({ activeVideo }: VideoContainerProps) {
  return (
    <div className="w-full h-full relative">
      {/* For now, just render the active video */}
      {activeVideo === 'recruit' && <RecruitmentAgentVideo />}
      {activeVideo === 'learn' && <LearningAgentVideo />}
    </div>
  );
}