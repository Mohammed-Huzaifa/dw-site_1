import type { ContentSection } from './types';

export const processContent: ContentSection = {
  id: 'process',
  title: 'Process 🔄',
  content: '',
  subsections: [
    {
      title: 'Development Methodology',
      content: `**Agile Prototyping and Data-Driven Refinement:** A 3-month focused build cycle prioritizing the core LLM-powered tutor and content A/B testing mechanism.`
    },
    {
      title: 'Educator Collaboration',
      content: `• **Pedagogical Validation:** Regular testing with experienced teachers to ensure the AI tutor's responses and tone are supportive and educationally correct.
• **Content Scoring Refinement:** Iteratively tuning the A/B test metrics (e.g., completion rate, accuracy, time spent) to accurately measure content effectiveness.
• **User-Centric UI:** Designing the teacher dashboard to present complex real-time data in simple, actionable visualizations.`
    },
    {
      title: 'Technical Evolution',
      content: `• **Vector Database Integration:** Migrated from basic JSON storage to a powerful vector store to manage and retrieve long-term student memory efficiently.
• **LLM Orchestration:** Implemented **Langchain** to manage complex, multi-step agent actions (e.g., 'explain a concept,' then 'generate a quiz,' then 'provide feedback').
• **Real-Time Database Choice:** Selected **Supabase** (PostgreSQL) for its powerful relational structure and real-time capabilities essential for the A/B testing dashboard.`
    }
  ]
};