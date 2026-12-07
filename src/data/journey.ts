import type { JourneyItem } from '../types/portfolio';

export const journeyItems: JourneyItem[] = [
  {
    id: 'uoj-cs',
    phase: 'CURRENT // YEAR 03',
    title: 'B.Sc. in Computer Science — University of Jaffna',
    context: 'Undergraduate Studies · Expected 2028',
    summary:
      'Building a strong foundation in algorithms, software engineering principles, databases, and computer science theory while applying coursework to practical builds.',
    tags: ['Computer Science', 'Problem Solving', 'Systems Thinking'],
  },
  {
    id: 'fullstack-shipping',
    phase: 'APPLIED // BUILDING',
    title: 'Shipping Real-World Software Systems',
    context: 'ShopFlow & ExamSprint',
    summary:
      'Moving from isolated prototypes to complete applications—tackling multi-tenant data isolation, POS inventory integrity, and rule-based prioritization logic.',
    tags: ['React', 'Node.js', 'Express.js', 'Cloud Firestore'],
  },
  {
    id: 'next-horizon',
    phase: 'NEXT // EXPLORING',
    title: 'Deepening Backend, Cloud & AI/ML Foundations',
    context: 'Internship Preparation',
    summary:
      'Focused on scalable backend architecture, practical machine learning applications, and cloud engineering while seeking a software engineering internship.',
    tags: ['Backend Systems', 'Machine Learning', 'Cloud'],
  },
];
