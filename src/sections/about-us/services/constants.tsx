import type { Service } from "./types";
import { BarsIcon } from "@/components/icons/services/bars-icon";
import { ResourceIcon } from "@/components/icons/services/resources-icon";
import { LinkIcon } from "@/components/icons/services/link-icon";
import { SparklesIcon } from "@/components/icons/services/sparkles-icon";
import { PenIcon } from "@/components/icons/services/pen-icon";
import { HeadSetIcon } from "@/components/icons/services/headset-icon";
// import { ShieldIcon } from "@/components/icons/services/shield-icon";
import { ExploreIcon } from "@/components/icons/services/explore-icon";
// import { ErrorIcon } from "@/components/icons/services/error-icon";
// NOTE: Icon mapping remains consistent with previous logic.
// The icons are now rendered at w-8 h-8 for better visibility.

export const services: Service[] = [
  {
    icon: <BarsIcon className="w-8 h-8" />,
    iconBg: "bg-black/20 border border-[#353739]",
    title: "Market Intelligence",
    description: "Gather real-time insights from global data sources for strategic decision-making and to identify market shifts."
  },
  {
    icon: <LinkIcon className="w-8 h-8" />,
    iconBg: "bg-black/20 border border-[#353739]",
    title: "Workflow Automation",
    description: "Automate complex internal processes using specialized AI agents to optimize team schedules and focus time."
  },
  {
    icon: <SparklesIcon className="w-8 h-8" />,
    iconBg: "bg-black/20 border border-[#353739]",
    title: "Experimentation Lab",
    description: "Accelerate R&D and product cycles by testing and learning faster with AI-aided simulations."
  },
  {
    icon: <ResourceIcon className="w-8 h-8" />,
    iconBg: "bg-black/20 border border-[#353739]",
    title: "Resource Optimization",
    description: "Deploy AI to continuously monitor and reallocate time, people, and budget for maximum output and efficiency."
  },
  {
    icon: <PenIcon className="w-8 h-8" />,
    iconBg: "bg-black/20 border border-[#353739]",
    title: "Content Writing",
    description: "Generate high-quality, on-brand content at scale, including blogs, emails, and product copy instantly."
  },
  {
    icon: <HeadSetIcon className="w-8 h-8" />,
    iconBg: "bg-black/20 border border-[#353739]",
    title: "Personalized Support",
    description: "Enhance customer experience with intelligent, empathetic AI agents that respond instantly to inquiries."
  },
  // {
  //   icon: <ShieldIcon className="w-8 h-8" />,
  //   iconBg: "bg-black/20 border border-[#353739]",
  //   title: "QA & Testing",
  //   description: "Ensure product quality by having AI coworkers simulate user interactions faster than manual testing."
  // },
  {
    icon: <ExploreIcon className="w-8 h-8" />,
    iconBg: "bg-black/20 border border-[#353739]",
    title: "Exploration Partner",
    description: "Discover new market opportunities and strategic solutions by utilizing AI to predict emerging industry trends."
  },
  // {
  //   icon: <ErrorIcon className="w-8 h-8" />,
  //   iconBg: "bg-black/20 border border-[#353739]",
  //   title: "AI Risk Management",
  //   description: "Protect sensitive data, detect anomalies, and implement adaptive intelligence governance policies for compliance."
  // }
];