export const PROFILE = {
  fullName: 'BATTULA VENKATA SANDEEP',
  nameLines: ['BATTULA', 'VENKATA', 'SANDEEP'] as const,
  brand: "SANDEEP'S PORTFOLIO",
  headline: 'CSE (AIML) Student | Aspiring Software Developer',
  tagline: 'A Developer in Progress. Always Building. Always Learning.',
  taglineLines: [
    'A Developer in Progress.',
    'Always Building.',
    'Always Learning.',
  ] as const,
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Machine Learning',
  university: 'GLA University, Greater Noida',
  duration: '2025 – 2029',
  location: 'India',
  email: 'battula.sandeep_cs.aiml25@gla.ac.in',
  githubUrl: 'https://github.com/battulasandeep2321-source',
  githubHandle: 'battulasandeep2321-source',
  linkedinUrl: 'https://www.linkedin.com/in/sandeep-battula-599418380/',
  linkedinHandle: 'sandeep-battula-599418380',
  photoPath: '/assets/sandeep-profile.jpg',
  aboutPhotoPath: '/assets/sandeep-about.jpg',
  resumePath: '/assets/Sandeep_Resume.pdf',
  resumeFileName: 'Sandeep_Resume.pdf',
  interests: [
    'Software Development',
    'Artificial Intelligence',
    'Machine Learning',
  ] as const,
  languagesSpoken: ['English', 'Hindi', 'Telugu', 'Odia'] as const,
  aboutLead:
    'I am a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at GLA University, Greater Noida.',
  aboutBody:
    'Interested in software development and AI/ML, I am continuously learning and exploring ways to turn ideas into practical, working solutions — from Python ETL pipelines and machine learning applications to core C systems and clean web interfaces.',
  careerObjective:
    'Seeking opportunities to apply Python, machine learning, data analysis, and software development knowledge while gaining practical engineering experience.',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const;

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  type: string;
  role: string;
  summary: string;
  tasks: string[];
  technologies: string[];
  repoUrl?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'codealpha',
    index: '01',
    organization: 'CodeAlpha',
    type: 'Python Internship · Virtual',
    role: 'Python Intern',
    summary:
      'Completed hands-on Python programming tasks published publicly in the Code_Alpha_Internship repository.',
    tasks: [
      'Built a file-backed console Hangman game reading vocabulary words from words.txt with replay support.',
      'Created a Stock Portfolio Tracker calculating total investment across a symbol price dictionary and saving output to portfolio.txt.',
      'Developed an interactive rule-based console Chatbot handling conversational prompts in Python.',
    ],
    technologies: ['Python', 'File Handling', 'CLI Applications'],
    repoUrl:
      'https://github.com/battulasandeep2321-source/Code_Alpha_Internship',
  },
  {
    id: 'decodelabs',
    index: '02',
    organization: 'DecodeLabs',
    type: 'Virtual Internship',
    role: 'Intern',
    summary:
      'Built and shipped four standalone frontend web projects published publicly in the Decodelabs_Internship repository.',
    tasks: [
      'Discover Dubai (index1.html) — editorial travel landing page with responsive layout and custom typography.',
      'Tidal Coffee Roasters (index2.html) — small-batch specialty coffee brand showcase webpage.',
      'Interactive Web Elements (index3.html) — collection of custom UI components and interactive web patterns.',
      'The Architecture of Trust (index4.html) — client-side form validation engine focused on user feedback.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    repoUrl:
      'https://github.com/battulasandeep2321-source/Decodelabs_Internship',
  },
];

export interface EducationItem {
  id: string;
  index: string;
  degree: string;
  specialization?: string;
  institution: string;
  period: string;
  score: string;
  details?: string;
  featured?: boolean;
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    index: '01',
    degree: 'B.Tech — Computer Science and Engineering',
    specialization: 'Artificial Intelligence and Machine Learning',
    institution: 'GLA University, Greater Noida',
    period: '2025 – 2029',
    score: 'CGPA 7.70 / 10',
    details: 'Semester 1: 7.05 · Semester 2: 8.26',
    featured: true,
  },
  {
    id: 'class-12',
    index: '02',
    degree: 'Class XII (Intermediate)',
    institution: 'Board of Intermediate Education, Andhra Pradesh (Vizag)',
    period: '2025',
    score: '96%',
  },
  {
    id: 'class-10',
    index: '03',
    degree: 'Class X (Secondary)',
    institution: 'CBSE, Cuttack, Odisha',
    period: '2023',
    score: '60.8%',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'az-900',
    title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
  },
  {
    id: 'adobe-ai',
    title: 'Adobe Design Fundamentals with AI',
    issuer: 'Adobe',
  },
  {
    id: 'communication',
    title: 'Communication Skills, Presentation Skills & Career Readiness',
    issuer: 'Professional Development',
  },
] as const;
