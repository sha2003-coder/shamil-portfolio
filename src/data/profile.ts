import uojLogo from '../assets/uoj-logo.jpg';
import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  fullName: 'A.J.M.SHAMIL',
  displayName: 'M.SHAMIL',
  headline: 'Computer Science Undergraduate',
  subHeadline: 'Aspiring Software Engineer · AI & Machine Learning Enthusiast',
  intro:
    'I am a Computer Science undergraduate passionate about building reliable, user-focused software and exploring practical applications of AI and machine learning. I enjoy turning real-world problems into clean, maintainable applications and am currently seeking software engineering internship opportunities where I can contribute, learn from experienced engineers, and grow.',
  location: 'Sri Lanka',
  email: 'mohammedshamil11223@gmail.com',
  availabilityStatus: 'seeking_swe_internship',
  careerIdentities: [
    'Computer Science Undergraduate',
    'Aspiring Software Engineer',
  ],
  technicalInterests: ['Backend Systems', 'Machine Learning', 'Cloud'],
  aboutParagraphs: [
    'I am currently a 3rd-year Bachelor of Science in Computer Science undergraduate at the University of Jaffna (expected graduation 2028). My engineering focus centers on designing dependable backend systems, exploring practical AI and machine learning workflows, and building clean cloud-backed applications.',
    'Rather than stopping at theory, I enjoy shipping complete software that solves everyday operational bottlenecks—from multi-tenant POS and inventory integrity in ShopFlow to algorithmic revision planning in ExamSprint. I am actively looking for a software engineering internship where I can contribute to production codebases and learn from experienced teams.',
  ],
  education: {
    institution: 'University of Jaffna',
    degree: 'Bachelor of Science in Computer Science',
    year: '3rd Year Undergraduate',
    expectedGraduation: '2028',
    location: 'Jaffna, Sri Lanka',
    logoSrc: uojLogo,
  },
  qualifications: [
    {
      id: 'gce-al',
      code: 'G.C.E. A/L // FIRST ATTEMPT',
      title: 'G.C.E. Advanced Level (A/L) Qualification',
      zScore: '0.9203',
      highlight:
        'Selected for the BSc in Computer Science programme at the University of Jaffna on my first attempt.',
      subjects: [
        { name: 'Combined Mathematics', grade: 'C' },
        { name: 'Physics', grade: 'C' },
        { name: 'Chemistry', grade: 'C' },
      ],
    },
  ],
  // To link a static PDF file, place `resume.pdf` inside `/public` and set this to './resume.pdf'.
  resumePdfUrl: '',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@sha2003-coder',
      url: 'https://github.com/sha2003-coder',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Add URL',
      url: 'https://www.linkedin.com/in/m-shamil-130516332',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: 'Add URL',
      url: 'https://www.instagram.com/_sh4mil/', // Paste your Instagram profile URL here when ready
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Add URL',
      url: 'https://www.facebook.com/share/1FLUqtxH4u/', // Paste your Facebook profile URL here when ready
    },
  ],
};
