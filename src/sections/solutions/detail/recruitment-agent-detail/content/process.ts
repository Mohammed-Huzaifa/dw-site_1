import type { ContentSection } from './types';

export const processContent: ContentSection = {
  id: 'process',
  title: 'Process 🔄',
  content: '',
  subsections: [
    {
      title: 'Development Methodology',
      content: `**Focused MVP Development & Validation:** A 3-month cycle prioritized core functionality: automated screening and fit prediction.`
    },
    {
      title: 'Recruiter Collaboration',
      content: `• **HR Feedback Loop:** Regular validation with corporate recruiters to refine screening rules and 'fit' scoring metrics.
• **Real-World Data Testing:** Training and testing the LLM and sentiment models against historical success/failure data for past hires.
• **Bias Auditing:** Continuous stress-testing of the AI using synthetic and real-world data to identify and neutralize algorithmic bias.`
    },
    {
      title: 'Technical Evolution',
      content: `• **LLM Fine-Tuning:** Began with a generic LLM, then fine-tuned it specifically for resume jargon and soft-skill detection.
• **Containerisation for Portability:** Implemented **Docker** from the start to ensure easy, secure deployment into client HR infrastructure.
• **Scalability Refinement:** Optimized **MongoDB** queries and data indexing to support instant document validation and retrieval.`
    }
  ]
};