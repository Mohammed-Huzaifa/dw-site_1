import type { ContentSection } from './types';

export const technicalImplementationContent: ContentSection = {
  id: 'technical-implementation',
  title: 'Technical Implementation ⚙️',
  content: '',
  subsections: [
    {
      title: '🧠 AI Screening Engine',
      content: `**Anthropic Claude & LLM Integration**

• Utilized **Anthropic's Claude** models for its strong reasoning and contextual understanding in resume parsing.
• Prompt engineering focused on defining explicit candidate scoring rubrics based on job descriptions.
• Custom data structures for weighted scoring of hard skills, soft skills, and years of experience.`
    },
    {
      title: '💬 Sentiment & Fit Analysis',
      content: `**Specialized LLM Fine-Tuning**

• Developed a proprietary layer around the LLM for **sentiment analysis** trained on successful employee performance reviews.
• The model predicts a **'Fit Score'** by analyzing tone, career trajectory narratives, and alignment with company values in cover letters and resumes.
• Used **Prisma** to manage the structured storage of complex scoring results and audit trails.`
    },
    {
      title: '🔒 Compliance & Document Validation',
      content: `**Real-time Document Auditing**

• Utilizes **Python** libraries for fast text extraction and keyword validation against a dynamically updated compliance checklist.
• Document validation endpoints check for mandatory certifications, legal disclaimers, and residency requirements.
• All validation steps are logged in **MongoDB** for a complete, auditable trail, achieving the **98% risk reduction** metric.`
    },
    {
      title: '📦 Infrastructure & Deployment',
      content: `**Docker & Azure Containerization**

• Application is fully containerized using **Docker** for seamless portability and version control.
• Deployed to **Azure App Services** to leverage enterprise-level security, scaling, and integration with corporate identity systems.
• Utilized **Azure Kubernetes Service (AKS)** for orchestrating multiple microservices related to data ingestion and LLM calls.`
    },
    {
      title: '💾 Data Architecture',
      content: `**MongoDB for Flexibility**

• Selected **MongoDB** for its flexible, schemaless structure, ideal for rapidly evolving candidate data and varying resume formats.
• Designed a core 'Candidate Profile' schema to aggregate raw resume data, fit scores, and compliance status.
• Implemented advanced indexing strategies to ensure **instant retrieval** of validated offer documents.`
    }
  ]
};