import shopflowDashboard from '../assets/projects/shopflow-dashboard.jpg';
import shopflowPos from '../assets/projects/shopflow-pos.jpg';
import shopflowScanner from '../assets/projects/shopflow-scanner.png';
import shopflowSticker from '../assets/projects/shopflow-sticker.jpg';
import shopflowAnalytics from '../assets/projects/shopflow-analytics.jpg';
import examsprintDashboard from '../assets/projects/examsprint-dashboard.png';
import examsprintQueue from '../assets/projects/examsprint-queue.png';
import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'shopflow',
    index: 'PROJECT_01',
    name: 'ShopFlow',
    tagline: 'Multi-Tenant Web & Windows Desktop POS & Shop Management System',
    problemSolved:
      'Eliminates manual billing errors, overselling, price-history corruption, and cross-shop data leaks across independent retail tenants.',
    description:
      'ShopFlow is a full-stack multi-tenant point-of-sale and shop management platform built for both web and Windows desktop workflows. It enforces strict per-shop tenant isolation with Firebase Auth and Cloud Firestore while giving cashiers fast dual-mode barcode scanning, custom sticker generation, and real-time business reporting.',
    contribution:
      'Sole creator — architected, designed, and built the full frontend, Express.js backend integration, multi-tenant data rules, POS workflows, and desktop packaging end-to-end.',
    technologies: [
      'JavaScript',
      'React 19',
      'React Router 7',
      'Vite',
      'Node.js',
      'Express.js',
      'Firebase Auth',
      'Cloud Firestore',
    ],
    features: [
      'Strict multi-tenant shop session isolation preventing cross-shop data leaks',
      'POS & Billing cart supporting USB/handheld and continuous camera barcode scanning (Code 128, EAN, UPC)',
      'Custom product barcode sticker generator with PNG export and print support',
      'Protected inventory and historical price integrity to prevent overselling and billing corruption',
      'Date-filtered Reports & Analytics with revenue KPIs and Cash/Card/Other tender breakdowns',
    ],
    githubUrl: 'https://github.com/sha2003-coder/shopflow',
    screenshots: [
      {
        src: shopflowPos,
        caption: 'POS / Billing interface with Dual Scanner Modes, live cart, and bill summary',
        alt: 'ShopFlow POS billing screen showing barcode input, camera scanner button, and billing cart',
      },
      {
        src: shopflowAnalytics,
        caption: 'Reports & Analytics dashboard with date-range filters and tender summaries',
        alt: 'ShopFlow reports and analytics dashboard showing sales totals, bills, and payment methods',
      },
      {
        src: shopflowScanner,
        caption: 'Continuous camera barcode scanner supporting Code 128, EAN, and UPC formats',
        alt: 'ShopFlow camera barcode scanner modal initializing continuous scanning',
      },
      {
        src: shopflowSticker,
        caption: 'Product barcode sticker generator with PNG download and print options',
        alt: 'ShopFlow product barcode sticker modal with SKU, price, and downloadable barcode PNG',
      },
      {
        src: shopflowDashboard,
        caption: 'Active shop session hub linking POS, inventory, sales invoices, and analytics',
        alt: 'ShopFlow shop management session dashboard showing shop profile and quick navigation',
      },
    ],
  },
  {
    id: 'examsprint',
    index: 'PROJECT_02',
    name: 'ExamSprint',
    tagline: 'Smart Study Revision Planner with Rule-Based Priority Scoring',
    problemSolved:
      'Helps university students decide what to revise first instead of relying on guesswork when multiple exams approach simultaneously.',
    description:
      'ExamSprint is a smart study revision planner that automatically ranks study topics based on exam urgency and student confidence. Powered by a transparent rule-based scoring algorithm (1–100), it continuously re-orders the live revision queue as exam dates near or confidence improves.',
    contribution:
      'Developed using React, Vite, JavaScript, and Vanilla CSS, implementing the rule-based priority scoring engine, live queue state, and browser persistence.',
    technologies: [
      'JavaScript',
      'React',
      'Vite',
      'Vanilla CSS',
      'Browser localStorage',
    ],
    features: [
      'Dynamic Priority Score (1–100) powered by a rule-based urgency + confidence algorithm',
      'High, Medium, and Low priority classifications with automatic revision queue sorting',
      'Add, edit, delete, complete, and restore study topics with real-time confidence updates',
      'Dashboard KPI progress tracking across total subjects, topics, high-priority count, and completion %',
      'Client-side persistence using browser localStorage with zero account setup required',
    ],
    githubUrl: 'https://github.com/sha2003-coder/ExamSprint',
    liveUrl: 'https://sha2003-coder.github.io/ExamSprint/',
    screenshots: [
      {
        src: examsprintQueue,
        caption: 'Live Revision Priority Queue ranking topics by urgency score and confidence level',
        alt: 'ExamSprint live revision queue showing High and Medium priority study topics with scores',
      },
      {
        src: examsprintDashboard,
        caption: 'Main dashboard overview with subject metrics and Add Study Topic form',
        alt: 'ExamSprint dashboard showing subject counters and study topic creation panel',
      },
    ],
  },
];
