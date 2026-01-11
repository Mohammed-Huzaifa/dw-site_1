import type { ContentSection } from './types';

export const technologiesContent: ContentSection = {
  id: 'technologies',
  title: 'Technologies Used 🛠️',
  content: '',
  subsections: [
    {
      title: 'Core AI & LLM',
      content: `• **Anthropic (Claude)** - Core Large Language Model for resume parsing and contextual reasoning.
• **Custom Python Pipeline** - Backend processing for data extraction and compliance checks.
• **Sentiment Analysis Models** - Fine-tuned for predicting candidate-to-role fit.`
    },
    {
      title: 'Backend & Data',
      content: `• **Python** - Primary language for the AI/ML backend and data processing scripts.
• **MongoDB** - NoSQL database for flexible and scalable storage of candidate profiles and audit logs.
• **Prisma** - ORM used for type-safe database access and structured management of scoring data.`
    },
    {
      title: 'Infrastructure & Deployment',
      content: `• **Docker** - Containerization tool for ensuring a consistent environment and secure enterprise deployment.
• **Azure** - Cloud platform for hosting, scalability, and integration with corporate infrastructure.`
    },
    {
      title: 'Frontend & APIs',
      content: `• **(Placeholder)** - A modern framework (e.g., React/Next.js) for the HR portal interface.
• **Custom APIs** - RESTful endpoints for screening, scoring, and document generation services.`
    }
  ]
};