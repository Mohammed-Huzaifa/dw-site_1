import { SEO } from "@/components/seo/SEO";
import { getCaseStudyStructuredData } from "@/utils/structured-data";
import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { RecruitmentAgentDetail } from "@/sections/solutions/detail/recruitment-agent-detail";
import { LearningAgentDetail } from "@/sections/solutions/detail/learning-agent-detail";

export function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  // Get case study metadata based on slug
  const getCaseStudyMeta = (slug: string | undefined) => {
    switch (slug) {
      case "recruitment-agent":
        return {
          title: "AI-Powered Autonomous Recruitment Agent",
          description: "An intelligent system built to solve high turnover and HR inefficiency by autonomously screening resumes.",
          image: "",
          datePublished: "2024-01-01"
        };
      case "learning-agent":
        return {
          title: "LLM-Powered Personalized Learning Agent Case Study",
          description: "An AI agent that automates personalized course content generation and provides 24/7 student tutoring, leading to a 35% reduction in student drop-off.",
          image: "",
          datePublished: "2024-06-01" 
        };
      default:
        return null;
    }
  };

  const caseStudyMeta = getCaseStudyMeta(slug);

  // Route to appropriate detail component based on slug
  const renderCaseStudyDetail = () => {
    switch (slug) {
      case "recruitment-agent":
        return <RecruitmentAgentDetail />;
      case "learning-agent":
        return <LearningAgentDetail />;
      default:
        return (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-heading mb-4">Case Study Not Found</h1>
              <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      {caseStudyMeta && (
        <SEO
          title={caseStudyMeta.title}
          description={caseStudyMeta.description}
          url={`https://www.digiworks.ai/solutions/${slug}`}
          type="article"
          image={caseStudyMeta.image}
          jsonLd={getCaseStudyStructuredData({
            ...caseStudyMeta,
            url: `https://www.digiworks.ai/solutions/${slug}`
          })}
        />
      )}
      <div className="min-h-screen bg-background">
        {renderCaseStudyDetail()}
      </div>
    </>
  );
}