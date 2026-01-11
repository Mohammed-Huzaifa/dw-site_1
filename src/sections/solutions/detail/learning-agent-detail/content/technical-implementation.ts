import type { ContentSection } from './types';

export const technicalImplementationContent: ContentSection = {
  id: 'technical-implementation',
  title: 'Technical Implementation ⚙️',
  content: '',
  subsections: [
    {
      title: '🧠 LLM Agent Orchestration',
      content: `**Langchain & Custom Tooling**

• **Langchain** is used to define the sequential logic of the tutoring agent (e.g., assess student query, search vector database for context, generate response, update student history).
• Utilized **Gemini** and **OpenAI** APIs, selectively choosing models based on task complexity (e.g., fast models for simple Q&A, powerful models for complex content generation).
• Custom tools allow the LLM to access the **Supabase** database to check student progress and curriculum requirements.`
    },
    {
      title: '📊 Real-Time A/B Testing Engine',
      content: `**Supabase Realtime & PostgreSQL Functions**

• Students are randomly assigned to a content variant group (A or B) upon session start.
• All interaction metrics (completion time, score, tutor interaction) are logged to **PostgreSQL**.
• **Supabase Realtime** pushes aggregated A/B test results to the teacher dashboard instantly, allowing educators to see which content performs better in real-time.`
    },
    {
      title: '💾 Vector Store for Memory & Context',
      content: `**PostgreSQL with pgvector**

• Used **PostgreSQL**'s "pgvector" extension to implement a vector database for storing curriculum segments and student historical context (memory).
• Retrieval-Augmented Generation (**RAG**) system ensures the tutor has factual, curriculum-specific context before generating a response.
• Long-term student memory allows the tutor to reference past mistakes or strengths during a session, enabling true personalization.`
    },
    {
      title: '🚀 Deployment & Performance',
      content: `**Vercel & Next.js**

• Application is deployed on **Vercel** for high-performance edge delivery, minimizing latency for the LLM-powered tutor.
• Utilized Next.js API routes for securely handling LLM calls and managing the backend logic for data persistence in Supabase.`
    }
  ]
};