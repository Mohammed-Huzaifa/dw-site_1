import type { ContentSection } from './types';

export const technologiesContent: ContentSection = {
  id: 'technologies',
  title: 'Technologies Used 🛠️',
  content: '',
  subsections: [
    {
      title: 'LLMs & AI Orchestration',
      content: `• **Gemini** - Core LLM for generative content and tutoring capabilities.
• **OpenAI** - Used alongside Gemini for advanced content generation and backup reasoning.
• **Langchain** - Framework for building and orchestrating the multi-step AI Learning Agent and its tools.`
    },
    {
      title: 'Backend & Data',
      content: `• **Supabase** - Cloud platform providing real-time functionality, authentication, and hosting.
• **PostgreSQL** - Core database for transactional data and a Vector Store for the AI's memory (via the pgvector extension).`
    },
    {
      title: 'Frontend & Framework',
      content: `• **Next.js** - React-based full-stack framework for rapid development and serverless functions.
• **TypeScript** - Type safety across the entire application.`
    },
    {
      title: 'Infrastructure & Deployment',
      content: `• **Vercel** - Deployment and hosting for optimal performance and integration with Next.js.`
    }
  ]
};