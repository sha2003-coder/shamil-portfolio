import type { SkillGroup } from '../types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend-languages',
    code: '01 / CLIENT & UI',
    title: 'Languages & Frontend',
    description:
      'Building responsive, component-driven web interfaces with clean state management and strong typing.',
    items: [
      'java',
      'python',
      'JavaScript',
      'TypeScript',
      'React',
      'React Router',
      'Vite',
      'Tailwind CSS',
      'HTML5 & CSS3',
    ],
  },
  {
    id: 'backend-data',
    code: '02 / SERVER & DATA',
    title: 'Backend & Databases',
    description:
      'Designing multi-tenant application logic, API services, authentication, and structured persistence.',
    items: [
      'Node.js',
      'Express.js',
      'Firebase Auth',
      'Cloud Firestore',
      'REST APIs',
      'Browser localStorage',
    ],
  },
  {
    id: 'focus-tooling',
    code: '03 / FOCUS & TOOLING',
    title: 'Engineering Focus & Workflow',
    description:
      'Core technical domains I am actively developing alongside version control and static deployment.',
    items: [
      'Backend Systems',
      'Machine Learning (Exploring)',
      'Cloud Technologies',
      'Rule-Based Scoring Logic',
      'Git & GitHub',
      'GitHub Pages',
    ],
  },
];
