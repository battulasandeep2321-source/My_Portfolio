export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    source: 'GitHub' | 'Resume' | 'GitHub + Resume';
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    subtitle: 'Programming foundations verified across repositories and resume',
    items: [
      { name: 'Python', source: 'GitHub + Resume' },
      { name: 'C', source: 'GitHub + Resume' },
      { name: 'Java', source: 'Resume' },
      { name: 'JavaScript', source: 'GitHub + Resume' },
      { name: 'SQL', source: 'Resume' },
    ],
  },
  {
    id: 'ai-ml-data',
    index: '02',
    title: 'AI / ML & Data Science',
    subtitle: 'Modeling, analysis, notebooks, and visual storytelling',
    items: [
      { name: 'Scikit-learn', source: 'GitHub + Resume' },
      { name: 'Pandas', source: 'GitHub + Resume' },
      { name: 'NumPy', source: 'Resume' },
      { name: 'Matplotlib', source: 'GitHub + Resume' },
      { name: 'Seaborn', source: 'GitHub + Resume' },
      { name: 'Plotly', source: 'GitHub + Resume' },
      { name: 'PyArrow', source: 'GitHub' },
      { name: 'Jupyter Notebook', source: 'GitHub' },
      { name: 'Power BI', source: 'GitHub' },
    ],
  },
  {
    id: 'web-apis',
    index: '03',
    title: 'Web & API Engineering',
    subtitle: 'Frontend interfaces, REST services, and data apps',
    items: [
      { name: 'HTML5', source: 'GitHub + Resume' },
      { name: 'CSS3', source: 'GitHub + Resume' },
      { name: 'FastAPI', source: 'GitHub' },
      { name: 'Streamlit', source: 'GitHub + Resume' },
      { name: 'Pydantic', source: 'GitHub' },
      { name: 'REST APIs', source: 'GitHub + Resume' },
      { name: 'JSON', source: 'GitHub' },
    ],
  },
  {
    id: 'core-data-eng',
    index: '04',
    title: 'Core & Data Engineering',
    subtitle: 'Structured systems, pipelines, and reliability',
    items: [
      { name: 'DSA', source: 'Resume' },
      { name: 'ETL Pipelines', source: 'GitHub + Resume' },
      { name: 'MySQL', source: 'GitHub' },
      { name: 'unittest', source: 'GitHub' },
      { name: 'PyYAML', source: 'GitHub' },
      { name: 'PowerShell', source: 'GitHub' },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools & Platforms',
    subtitle: 'Daily engineering environment and deployment workflow',
    items: [
      { name: 'Git & GitHub', source: 'GitHub + Resume' },
      { name: 'VS Code', source: 'Resume' },
      { name: 'Figma', source: 'Resume' },
      { name: 'Vercel', source: 'GitHub' },
    ],
  },
];

export const MARQUEE_TECH = [
  'PYTHON',
  'SCIKIT-LEARN',
  'FASTAPI',
  'PANDAS',
  'ETL PIPELINES',
  'POWER BI',
  'JAVASCRIPT',
  'C PROGRAMMING',
  'STREAMLIT',
  'PLOTLY',
  'MYSQL',
  'HTML5 / CSS3',
  'PYARROW',
  'JUPYTER',
  'AZURE AZ-900',
] as const;
