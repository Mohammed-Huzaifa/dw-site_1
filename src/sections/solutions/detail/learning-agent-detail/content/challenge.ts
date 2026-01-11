import type { ContentSection } from './types';

export const challengeContent: ContentSection = {
  id: 'challenge',
  title: 'Challenge 🎯',
  content: '',
  subsections: [
    {
      title: 'Educational Pain Points',
      content: `The current education system struggles to scale personalization, leading to high student drop-off rates and inefficient teaching:

• **Manual Scaling for Personalization:** Teachers cannot manually create tailored content paths for every student's unique needs and pace.
• **Lack of Content Feedback:** Educators lack real-time data on which specific content variants (lectures, problems, examples) are most effective.
• **Limited Student Support:** Students often face learning plateaus outside of class hours without immediate, knowledgeable tutoring support.
• **Teacher Burnout:** Excessive time is spent on content creation and grading instead of direct student interaction.`
    },
    {
      title: 'Technical Constraints',
      content: `• **LLM Context Window Management:** Maintaining long-term student state and context for personalized tutoring without excessive API costs.
• **Real-time A/B Testing Infrastructure:** Building a robust system for splitting, tracking, and analyzing engagement data across multiple content variants instantly.
• **Data Scalability:** Handling massive amounts of student interaction data (chats, answers, time-on-task) and rapidly querying it for teacher insights.
• **Content Coherence:** Ensuring that AI-generated content remains factually accurate, pedagogically sound, and adheres to specific curriculum standards.`
    },
    {
      title: 'User Needs',
      content: `Educators needed an agent that could function as a dedicated teaching assistant—automating content personalization and student support while providing data-driven feedback to help them improve their core teaching materials.`
    }
  ]
};