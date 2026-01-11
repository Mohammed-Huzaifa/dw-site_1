import { AnthropicIcon } from "@/components/icons/skills/anthropic-icon";
import { DockerIcon } from "@/components/icons/skills/docker-icon";
import { AzureIcon } from "@/components/icons/skills/azure-icon";
import { PrismaIcon } from "@/components/icons/skills/prisma-icon";
import { PythonIcon } from "@/components/icons/skills/python-icon";
import { MongodbIcon } from "@/components/icons/skills/mongo-db-icon";
import type { CaseStudyData } from "../types";

export const recruitmentAgentData: CaseStudyData = {
  projectData: {
    slug: "recruitment-agent",
    title: "Recruitment Agent",
    description: "Built in 3 months",
    sections: [
      {
        title: "Problem",
        items: [
          "• High turnover from poor role-fit.",
          "• HR staff waste time screening resumes."
        ]
      },
      {
        title: "Solution",
        items: [
          "• AI screens resumes autonomously.",
          "• Sentiment analysis predicts fit.",
          "• LLM validates offer documents instantly. "
        ]
      },
      {
        title: "Impact",
        items: [
          "• 40% faster time-to-hire.",
          "• 98% reduction in compliance risks."
        ]
      }
    ],
    buttons: {
      githubUrl: "https://github.com/techaras/lasi-ai-app",
      detailPath: "/solutions/recruitment-agent"
    }
  },
  techStack: [
    { icon: <AnthropicIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Anthropic" },
    { icon: <DockerIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Docker" },
    { icon: <AzureIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Azure" },
    { icon: <PrismaIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Prisma" },
    { icon: <PythonIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "Python" },
    { icon: <MongodbIcon className="[@media(min-width:1390px)]:w-12 [@media(min-width:1390px)]:h-12 w-10 h-10" />, name: "MongoDB" }
  ]
};