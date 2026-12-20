export type ProjectCategory =
  | 'All'
  | 'AI & ML'
  | 'Data Engineering'
  | 'Web'
  | 'Internships'
  | 'Systems';

export interface ProjectItem {
  id: string;
  index: string;
  repoName: string;
  title: string;
  tagline: string;
  description: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  primaryLanguage: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  highlights: string[];
  files: string[];
  featured?: boolean;
  year: string;
  accentHue: 'lime' | 'emerald' | 'slate';
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & ML',
  'Data Engineering',
  'Web',
  'Internships',
  'Systems',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'conversioniq',
    index: '01',
    repoName: 'E-COMMERCE-PROJECT-1',
    title: 'Online Purchase Conversion Advisor',
    tagline: 'ConversionIQ — End-to-End ML Web Application',
    description:
      'Academic machine learning application that predicts online shopping purchase probability using a Logistic Regression pipeline trained on the UCI Online Shoppers Purchasing Intention dataset, served via FastAPI and presented through both the ConversionIQ web dashboard and a Streamlit interface.',
    categories: ['AI & ML', 'Web'],
    primaryLanguage: 'Python / Jupyter',
    technologies: [
      'Python',
      'Scikit-learn',
      'FastAPI',
      'Pydantic',
      'Pandas',
      'Streamlit',
      'Matplotlib',
      'Seaborn',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    githubUrl:
      'https://github.com/battulasandeep2321-source/E-COMMERCE-PROJECT-1',
    liveUrl: 'https://onlinepurchaseconversion.vercel.app/',
    highlights: [
      'Trains a scikit-learn Pipeline (StandardScaler, OneHotEncoder, LogisticRegression) with evaluation charts and standalone training script.',
      'FastAPI backend exposes GET /health and POST /predict endpoints with input validation and CORS support.',
      'Deployed single-page ConversionIQ dashboard on Vercel classifying conversion priority into Low / Medium / High tiers.',
    ],
    files: [
      'backend/',
      'frontend/',
      'ml_models/',
      'experiments/',
      'api/',
      'requirements.txt',
      'vercel.json',
    ],
    featured: true,
    year: '2026',
    accentHue: 'lime',
  },
  {
    id: 'crypto-pipeline',
    index: '02',
    repoName: 'Data-engineerring-project.',
    title: 'Cryptocurrency Market Data Pipeline',
    tagline: 'Bronze / Silver / Gold ETL Architecture',
    description:
      'Local CoinGecko market data pipeline structured around Bronze, Silver, and Gold layers for daily crypto snapshot analytics — ingesting raw USD market JSON snapshots, cleaning into Parquet datasets, and computing gainers, volume leaders, and market summaries.',
    categories: ['Data Engineering'],
    primaryLanguage: 'Python',
    technologies: [
      'Python',
      'Pandas',
      'PyArrow',
      'Plotly',
      'PyYAML',
      'Requests',
      'CoinGecko API',
      'MySQL',
    ],
    githubUrl:
      'https://github.com/battulasandeep2321-source/Data-engineerring-project.',
    highlights: [
      'Bronze layer archives dated raw CoinGecko JSON snapshots.',
      'Silver layer validates and standardizes market records into Parquet format.',
      'Gold layer generates analytics for top gainers, top volume, market summary, and market cap leaders with unittest discovery support.',
    ],
    files: [
      'extract.py',
      'transform.py',
      'load.py',
      'validate.py',
      'orchestor.py',
      'pipeline.py',
      'mysqlConnect.py',
      'log.py',
    ],
    featured: true,
    year: '2026',
    accentHue: 'emerald',
  },
  {
    id: 'mldv-labs',
    index: '03',
    repoName: 'ML-DV_Lab_Experiment_BATTULA_VENKATA_SANDEEP',
    title: 'ML & Data Visualization Lab Archive',
    tagline: '9 ML Notebooks + 8 Power BI Dashboards',
    description:
      'Structured academic laboratory repository uniting nine core machine learning experiments in Jupyter Notebook alongside eight interactive Power BI data visualization workbooks covering forecasting, geo maps, and dashboarding.',
    categories: ['AI & ML', 'Data Engineering'],
    primaryLanguage: 'Jupyter Notebook',
    technologies: ['Python', 'Jupyter Notebook', 'Power BI'],
    githubUrl:
      'https://github.com/battulasandeep2321-source/ML-DV_Lab_Experiment_BATTULA_VENKATA_SANDEEP',
    highlights: [
      'ML suite: Linear, Multiple & Logistic Regression, Regularization, PCA, SVM, Decision Tree, Naive Bayes, and K-Means Clustering.',
      'Data Visualization suite: Data cleaning, Bar/Line, Pie/Donut, TreeMap, Geo Visualizations, Interactive Dashboard, and Time-Series Forecast (.pbix).',
    ],
    files: ['Machine Learning/ (9 .ipynb)', 'Data Visualization/ (8 .pbix)'],
    featured: true,
    year: '2026',
    accentHue: 'lime',
  },
  {
    id: 'decodelabs-repo',
    index: '04',
    repoName: 'Decodelabs_Internship',
    title: 'DecodeLabs Web Showcase',
    tagline: 'Four Frontend Interfaces & Form Validation Engine',
    description:
      'Portfolio of four standalone frontend web builds completed during the DecodeLabs virtual internship, spanning travel editorial layout, specialty brand design, interactive UI patterns, and form validation.',
    categories: ['Internships', 'Web'],
    primaryLanguage: 'HTML',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl:
      'https://github.com/battulasandeep2321-source/Decodelabs_Internship',
    highlights: [
      'index1.html — Discover Dubai responsive travel webpage.',
      'index2.html — Tidal Coffee Roasters brand page.',
      'index3.html — Interactive Web Elements component showcase.',
      'index4.html — The Architecture of Trust form validation engine.',
    ],
    files: [
      'index1.html',
      'index2.html',
      'index3.html',
      'index4.html',
      'README.md',
    ],
    year: '2026',
    accentHue: 'slate',
  },
  {
    id: 'codealpha-repo',
    index: '05',
    repoName: 'Code_Alpha_Internship',
    title: 'CodeAlpha Python Suite',
    tagline: 'Hangman, Stock Tracker & Rule-Based Chatbot',
    description:
      'Three interactive Python console applications developed during the CodeAlpha internship, exercising file I/O, dictionaries, loops, and conditional dialog logic.',
    categories: ['Internships', 'Systems'],
    primaryLanguage: 'Python',
    technologies: ['Python', 'File I/O'],
    githubUrl:
      'https://github.com/battulasandeep2321-source/Code_Alpha_Internship',
    highlights: [
      '1st.py — Word-file driven Hangman game backed by words.txt.',
      '2nd.py — Stock Portfolio Tracker computing total investment and writing portfolio.txt.',
      '3rd.py — Rule-based console chatbot responding to conversational inputs.',
    ],
    files: ['1st.py', '2nd.py', '3rd.py', 'words.txt', 'portfolio.txt'],
    year: '2026',
    accentHue: 'emerald',
  },
  {
    id: 'food-delivery',
    index: '06',
    repoName: 'C-PROJECT',
    title: 'Online Food Delivery System',
    tagline: 'Console Application Built in C',
    description:
      'Structured C program implementing a console-based food delivery workflow using structures, arrays, modular functions, and persistent file storage via userdata.txt.',
    categories: ['Systems'],
    primaryLanguage: 'C',
    technologies: ['C', 'File Handling', 'Data Structures'],
    githubUrl: 'https://github.com/battulasandeep2321-source/C-PROJECT',
    highlights: [
      'User registration backed by userdata.txt persistence.',
      'Menu ordering, billing calculation, and order history modules built with C structs and arrays.',
    ],
    files: ['Food_devilery.c', 'userdata.txt'],
    year: '2026',
    accentHue: 'slate',
  },
  {
    id: 'shopnow',
    index: '07',
    repoName: 'DESIGN-THINKING-PROJECT',
    title: 'ShopNow E-Commerce UI',
    tagline: 'Frontend Storefront Prototype',
    description:
      'Multi-section storefront prototype titled ShopNow built with HTML, CSS, and JavaScript featuring navigation chrome, product styling, and global overlay interactions.',
    categories: ['Web'],
    primaryLanguage: 'HTML / CSS',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl:
      'https://github.com/battulasandeep2321-source/DESIGN-THINKING-PROJECT',
    highlights: [
      'Dedicated stylesheet (style1.css) and interactive client script (script1.js).',
      'Global overlay and structured header navigation design.',
    ],
    files: ['index.html', 'style1.css', 'script1.js', 'myntra_logo.png'],
    year: '2026',
    accentHue: 'slate',
  },
  {
    id: 'online-test-portal',
    index: '08',
    repoName: 'Online-test-portal.',
    title: 'Online Test Portal',
    tagline: 'JSON-Driven Browser Assessment Tool',
    description:
      'Lightweight browser-based testing portal reading quiz items from questions.json with vanilla JavaScript logic and an included PowerShell launcher script (start_server.ps1).',
    categories: ['Web', 'Systems'],
    primaryLanguage: 'JavaScript',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'PowerShell', 'JSON'],
    githubUrl:
      'https://github.com/battulasandeep2321-source/Online-test-portal.',
    highlights: [
      'Separates question content cleanly into questions.json.',
      'Includes start_server.ps1 for one-command local hosting on port 5500.',
    ],
    files: [
      'index.html',
      'script.js',
      'style.css',
      'questions.json',
      'start_server.ps1',
    ],
    year: '2025',
    accentHue: 'emerald',
  },
  {
    id: 'atm-simulator',
    index: '09',
    repoName: 'ATM-SIMULATOR',
    title: 'SBI ATM Simulator',
    tagline: 'Interactive Web Interface',
    description:
      'Single-file responsive web application simulating an ATM banking interface inside ATM.html.',
    categories: ['Web'],
    primaryLanguage: 'HTML',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/battulasandeep2321-source/ATM-SIMULATOR',
    highlights: [
      'Viewport-aware mobile-friendly layout packed inside a single portable HTML file.',
    ],
    files: ['ATM.html', 'README.md'],
    year: '2026',
    accentHue: 'slate',
  },
  {
    id: 'python-mini',
    index: '10',
    repoName: 'Python-projects',
    title: 'Python Mini Projects',
    tagline: 'Utilities & Computer Vision Experiments',
    description:
      'Collection of focused standalone Python scripts exploring everyday utilities, randomization, and face detection.',
    categories: ['AI & ML', 'Systems'],
    primaryLanguage: 'Python',
    technologies: ['Python'],
    githubUrl: 'https://github.com/battulasandeep2321-source/Python-projects',
    highlights: [
      'QR code generator.py — programmatic QR generation.',
      'face detection.py — introductory Python face detection script.',
      'password generator.py & number guessing .py — CLI utility scripts.',
    ],
    files: [
      'QR code generator.py',
      'face detection.py',
      'password generator.py',
      'number guessing .py',
    ],
    year: '2026',
    accentHue: 'lime',
  },
];
