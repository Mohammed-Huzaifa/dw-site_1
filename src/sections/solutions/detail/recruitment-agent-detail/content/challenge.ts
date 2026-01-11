import type { ContentSection } from './types';

export const challengeContent: ContentSection = {
  id: 'challenge',
  title: 'Challenge 🎯',
  content: '',
  subsections: [
    {
      title: 'Business Pain Points',
      content: `The traditional recruitment process is riddled with inefficiencies that severely impact business performance and culture:

• **High Turnover from Poor Fit:** Manual screening often overlooks key indicators, leading to bad hires and subsequent high employee turnover.
• **Wasted HR Staff Time:** HR professionals spend countless hours on the tedious, repetitive task of screening thousands of resumes.
• **Compliance and Bias Risks:** Unconscious bias in manual screening increases compliance risks and limits diversity.
• **Slow Time-to-Hire:** The protracted screening phase delays hiring, causing critical roles to remain unfilled for too long.`
    },
    {
      title: 'Technical Constraints',
      content: `• **Contextual Understanding of Resumes:** Accurately interpreting non-standard resume formats and extracting relevant experience beyond keywords.
• **Ethical AI & Bias Mitigation:** Developing an AI model that is provably fair and avoids propagating historical hiring biases.
• **Sentiment Analysis Accuracy:** Fine-tuning the LLM to accurately predict a candidate's 'fit' and soft skills from document text.
• **High-Volume Document Processing:** Building a scalable backend to instantly validate and process thousands of documents simultaneously.`
    },
    {
      title: 'User Needs',
      content: `Recruitment teams needed an autonomous system that could not only handle the high-volume screening load but also provide predictive insights into **candidate-to-role fit**—moving beyond keywords to measure true potential and cultural alignment.`
    }
  ]
};