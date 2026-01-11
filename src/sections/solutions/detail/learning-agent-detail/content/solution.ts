import type { ContentSection } from './types';

export const solutionContent: ContentSection = {
  id: 'solution',
  title: 'Solution ✨',
  content: '',
  subsections: [
    {
      title: 'High-Level Approach',
      content: `A comprehensive **AI Learning Agent** that uses state-of-the-art LLMs (Gemini/OpenAI) to automate personalized content delivery, provide 24/7 student tutoring, and deliver real-time content optimization data to educators.`
    },
    {
      title: 'Core Features',
      content: `• **🤖 AI Content Generator:** Automatically generates custom explanations, examples, and practice problems tailored to individual student performance.
• **📊 Real-time Content A/B Testing:** Automatically splits students into groups to test content variants, revealing which materials lead to higher engagement and learning outcomes.
• **🧑‍🏫 LLM-Powered 24/7 Tutor:** An always-on conversational agent that provides step-by-step guidance and feedback based on the specific curriculum.
• **📉 Dropout Prediction:** Machine learning models flag students at risk of drop-off based on tutor interaction and performance data.`
    },
    {
      title: 'Architecture Overview',
      content: `**LLM Agent Pipeline:** Gemini/OpenAI → Langchain Orchestration → PostgreSQL/Supabase (Vector Store for memory).

**Real-Time Data Backbone:** **Supabase** provides the **PostgreSQL** database and real-time features necessary for the A/B testing dashboard.

**Deployment:** Fully deployed on **Vercel** for seamless integration and highly performant edge network delivery.`
    }
  ]
};