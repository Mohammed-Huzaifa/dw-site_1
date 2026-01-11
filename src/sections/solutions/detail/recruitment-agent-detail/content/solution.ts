import type { ContentSection } from './types';

export const solutionContent: ContentSection = {
  id: 'solution',
  title: 'Solution ✨',
  content: '',
  subsections: [
    {
      title: 'High-Level Approach',
      content: `A proprietary **AI Recruitment Agent** built to autonomously screen resumes, predict role-fit using advanced sentiment analysis, and instantly generate compliant offer documents, delivering a **40% faster time-to-hire** and reducing compliance risk by **98%**.`
    },
    {
      title: 'Core Features',
      content: `• **🤖 Autonomous Screening:** AI screens and ranks candidates 24/7, eliminating HR staff involvement in the initial review stage.
• **🧠 Predictive Fit Analysis:** A fine-tuned LLM uses **Sentiment Analysis** to predict cultural and role fit, minimizing poor hires.
• **✅ Instant Compliance Validation:** Automatically cross-references candidate documents against regulatory and company requirements.
• **📄 Offer Document Generation:** Generates valid, customizable offer letters and supporting documents instantly upon approval.`
    },
    {
      title: 'Architecture Overview',
      content: `**Core AI Pipeline:** Resume Ingestion → Extraction → Fit Scoring (LLM/Sentiment) → Document Validation.

**Data Persistence:** **MongoDB** for flexible, high-speed storage of candidate profiles and compliance logs.

**Secure Deployment:** Containerized with **Docker** for guaranteed environment consistency and secure setup within enterprise firewalls.

**Cloud Backbone:** Hosted on **Azure** for robust scalability and enterprise-grade security features.`
    }
  ]
};