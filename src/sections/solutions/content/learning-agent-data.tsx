import { GeminiIcon } from "@/components/icons/skills/gemini-icon";
import { OpenaiIcon } from "@/components/icons/skills/open-ai-icon";
import { LangchainIcon } from "@/components/icons/skills/langchain-icon";
import { SupabaseIcon } from "@/components/icons/skills/supabase-icon";
import { PostgresqlIcon } from "@/components/icons/skills/postgresql-icon";
import { VercelIcon } from "@/components/icons/skills/vercel-icon";
import type { CaseStudyData } from "../types";

export const learningAgentData: CaseStudyData = {
  projectData: {
    slug: "learning-agent",
    title: "Learning Agent",
    description: "Built in 3 months",
    sections: [
      {
        title: "Problem",
        items: [
          "• Manual scaling for personalized learning.",
          "• Educators lack instant content feedback."
        ]
      },
      {
        title: "Solution",
        items: [
          "• AI generates custom course content.",
          "• Real-time content A/B testing.",
          "• LLM-powered 24/7 student tutor.",
        ]
      },
      {
        title: "Impact",
        items: [
          "• 35% reduction in student drop-off.",
          "• 5 hours per week saved by teachers."
        ]
      }
    ],
    buttons: {
      githubUrl: "https://github.com/techaras/form-automation-dev/",
      detailPath: "/solutions/learning-agent"
    }
  },
  techStack: [
    { icon: <GeminiIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Gemini" },
    { icon: <OpenaiIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Open AI" },
    { icon: <LangchainIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Langchain" },
    { icon: <PostgresqlIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "PostgreSQL" },
    { icon: <VercelIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Vercel" },
    { icon: <SupabaseIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Supabase" }
  ]
};