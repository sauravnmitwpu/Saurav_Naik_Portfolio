export type ProjectCategory =
  | 'All'
  | 'AI & LLMs'
  | 'MERN & Full-Stack'
  | 'Machine Learning'
  | 'Data & Java';

export type SkillCategory =
  | 'All'
  | 'AI & LLMs'
  | 'Java & Full-Stack'
  | 'Data & Oracle EBS'
  | 'DevOps & Design';

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  boardOrLocation: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  domain: string;
  duties: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  period: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  details: string[];
  technologies: string[];
  motif: 'healthcare' | 'vision' | 'auth' | 'attendance' | 'court' | 'data';
}

export interface SkillGroup {
  id: string;
  title: string;
  category: Exclude<SkillCategory, 'All'>;
  description: string;
  skills: string[];
}

export interface MlStudyItem {
  id: string;
  title: string;
  domain: string;
  period: string;
  models: string[];
  dataset: string;
  methodology: string;
  outcome: string;
}

export interface ResearchPaperItem {
  id: string;
  title: string;
  journal: string;
  journalShort: string;
  issue: string;
  date: string;
  paperId: string;
  url: string;
  abstract: string;
  keywords: string[];
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  paragraphs: string[];
  externalUrl?: string;
  externalLabel?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  focus: string;
  description: string;
}

export interface HobbyItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  motif: 'reading' | 'table-tennis' | 'chess' | 'badminton' | 'code' | 'speaking';
}

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: 'Award' | 'Leadership' | 'Community' | 'Hackathon';
  description: string;
}

export interface SectionLink {
  id: string;
  label: string;
}

export const RESUME_PDF_PATH = '/assets/aistudio/Saurav_Naik_Resume_400d93bb.pdf';

export const PROFILE = {
  fullName: 'Saurav Naik',
  displayRole: 'Jr. Associate at Synechron',
  tagline: 'Passionate about technology and AI — turning ideas into intelligent, reliable software.',
  headline: 'Passionate about technology and AI — building what comes next.',
  location: 'Pune, Maharashtra, India',
  address: 'M-204 Samrajya, Shivitirthnagar, Paud Road, Pune, Maharashtra, 411038, India',
  email: 'sauravn0912@gmail.com',
  phone: '+91 9075132395',
  rawPhone: '9075132395',
  linkedin: 'https://www.linkedin.com/in/sauravnaik/',
  medium: 'https://medium.com/@1032211306',
  avatarPath: '/assets/aistudio/image_a9c0ed3a.png',
  objective:
    'Computer Science Engineering graduate with professional experience in Oracle Financials, enterprise application support, and full-stack development. Skilled in troubleshooting, database management, and AI/ML technologies, with a strong interest in developing reliable, scalable, and intelligent software solutions while continuously enhancing technical and problem-solving skills.',
  aboutExtended:
    'Currently serving as a Jr. Associate at Synechron supporting Mizuho UK’s Oracle EBS R12 Financials modules (AP, AR, GL, and Trade Subledger), I bridge mission-critical database operations with modern software architecture. My background spans researching Large Language Models and speech pipelines at CDAC, publishing peer-reviewed machine learning papers, and engineering full-stack applications across Java/Spring Boot, MERN, FastAPI, PostgreSQL, and Agentic AI tooling.',
  aboutAi:
    'Artificial Intelligence is at the core of what excites me about modern engineering — from evaluating open-weight Large Language Models such as BERT, PaLM, Llama 3.1, and Mixtral 8x7B at CDAC to designing Agentic AI and Speech-to-Text workflows for clinical nursing documentation. I am especially passionate about bringing AI into real-world enterprise systems with strong data foundations, disciplined validation, and human-in-the-loop reliability.',
  highlights: [
    { label: 'B.Tech Aggregate', value: '8.37 CGPA', detail: 'MIT World Peace University' },
    { label: 'Research Papers', value: '3 Published', detail: 'TIJER, JETIR & QAnalytics' },
    { label: 'Experience', value: '2 Roles', detail: 'Synechron & CDAC' },
    { label: 'Recognition', value: 'Top 40', detail: 'Student Achiever Award' },
  ],
};

export const SECTION_LINKS: SectionLink[] = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'research-papers', label: 'Research' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'courses', label: 'Courses' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'games', label: 'Games' },
  { id: 'awards', label: 'Awards' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export interface TechToken {
  label: string;
  group: 'language' | 'ai' | 'fullstack' | 'data' | 'devops';
}

export const INTRO_TECH_STACK: TechToken[] = [
  // Core Languages
  { label: 'Python', group: 'language' },
  { label: 'Java', group: 'language' },
  { label: 'JavaScript', group: 'language' },
  { label: 'C++', group: 'language' },
  { label: 'C', group: 'language' },
  { label: 'SQL', group: 'language' },
  { label: 'PL/SQL', group: 'language' },
  { label: 'R', group: 'language' },
  { label: 'MATLAB', group: 'language' },
  // AI, LLMs & ML
  { label: 'Agentic AI', group: 'ai' },
  { label: 'LLMs', group: 'ai' },
  { label: 'BERT', group: 'ai' },
  { label: 'PaLM', group: 'ai' },
  { label: 'Llama 3.1', group: 'ai' },
  { label: 'Mixtral 8x7B', group: 'ai' },
  { label: 'CNN', group: 'ai' },
  { label: 'YOLOv8', group: 'ai' },
  { label: 'OpenCV', group: 'ai' },
  { label: 'XGBoost', group: 'ai' },
  { label: 'NLP', group: 'ai' },
  { label: 'SVM · KNN', group: 'ai' },
  // Full-Stack & Java Frameworks
  { label: 'Spring Boot', group: 'fullstack' },
  { label: 'Hibernate', group: 'fullstack' },
  { label: 'JDBC', group: 'fullstack' },
  { label: 'ReactJS', group: 'fullstack' },
  { label: 'Node.js', group: 'fullstack' },
  { label: 'Express.js', group: 'fullstack' },
  { label: 'FastAPI', group: 'fullstack' },
  { label: 'MERN Stack', group: 'fullstack' },
  { label: 'Streamlit', group: 'fullstack' },
  // Data Engineering & Enterprise
  { label: 'Oracle EBS R12', group: 'data' },
  { label: 'PostgreSQL', group: 'data' },
  { label: 'MongoDB', group: 'data' },
  { label: 'SQL Developer', group: 'data' },
  // DevOps & Design
  { label: 'Git', group: 'devops' },
  { label: 'Jenkins', group: 'devops' },
  { label: 'Linux', group: 'devops' },
  { label: 'Postman', group: 'devops' },
  { label: 'Figma', group: 'devops' },
  { label: 'Jira', group: 'devops' },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'mit-wpu',
    degree: 'Bachelor of Computer Science and Engineering',
    institution: 'MIT World Peace University',
    boardOrLocation: 'Pune, Maharashtra',
    scoreLabel: 'Aggregate',
    scoreValue: '8.37 CGPA',
    highlights: [
      'Student Achiever Award recipient — recognized among the top 40 students in college (May 2025).',
      'Served as Technical Head for the Computer Society of India (CSI), MIT-WPU chapter.',
      'Published three peer-reviewed papers in machine learning, computer vision, and medical imaging.',
    ],
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'MES BSM HSS College',
    boardOrLocation: 'Maharashtra State Board',
    scoreLabel: 'Aggregate',
    scoreValue: '83.38%',
    highlights: [
      'Built strong analytical grounding in mathematics, physics, and foundational computing.',
    ],
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Sinhagad Springdale School',
    boardOrLocation: 'Maharashtra State Board',
    scoreLabel: 'Aggregate',
    scoreValue: '70.60%',
    highlights: [
      'Brainathon Prize Recipient (April 2019) recognizing early problem-solving aptitude.',
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'synechron',
    role: 'Jr. Associate',
    company: 'Synechron',
    period: 'Jun 2025 – Present',
    location: 'Pune, India',
    domain: 'Enterprise Financials & SQL Engineering',
    duties: [
      'Supported Mizuho UK’s Oracle EBS R12 Financials modules, including Accounts Payable (AP), Accounts Receivable (AR), General Ledger (GL), and Trade Subledger.',
      'Resolved production incidents and service requests through SQL-based investigation and structured root-cause analysis.',
      'Investigated financial data discrepancies and supported authorized datafix activities using SQL Developer.',
      'Monitored concurrent programs, batch jobs, and file-processing pipelines to ensure smooth financial operations.',
      'Generated financial reports and leveraged BLACKBOX AI to accelerate SQL analysis and troubleshooting workflows.',
    ],
    technologies: ['Oracle EBS R12', 'SQL', 'PL/SQL', 'SQL Developer', 'Batch Monitoring', 'BLACKBOX AI', 'Linux'],
  },
  {
    id: 'cdac',
    role: 'Project Engineer Intern',
    company: 'CDAC (Centre for Development of Advanced Computing)',
    period: 'Jul 2024 – Dec 2024',
    location: 'Pune, India',
    domain: 'AI, LLMs & Full-Stack Prototyping',
    duties: [
      'Developed a full-stack login application using ReactJS, FastAPI, Python, and PostgreSQL.',
      'Performed speech data validation, preprocessing, document processing, and WordCloud generation.',
      'Prepared and structured textual datasets for Large Language Model (LLM) fine-tuning and retrieval applications.',
      'Explored and evaluated BERT, PaLM, Llama 3.1, and Mixtral 8x7B across language-processing benchmarks.',
      'Tested AI models interactively using Streamlit and contributed to an LLM-based court application prototype.',
    ],
    technologies: ['Python', 'FastAPI', 'ReactJS', 'PostgreSQL', 'BERT', 'Llama 3.1', 'Mixtral 8x7B', 'PaLM', 'Streamlit'],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'nursing-llm',
    title: 'Enhancing Nursing Documentation Using LLMs & Speech-to-Text',
    type: 'Final Year Project',
    period: 'Jan 2025 – May 2025',
    category: 'AI & LLMs',
    summary:
      'AI-powered clinical documentation architecture combining automated speech recognition with Large Language Models to convert spoken nursing notes into structured medical records.',
    details: [
      'Conducted research and collected healthcare datasets, including the MTSamples Medical Transcriptions Dataset, for an AI-powered nursing documentation system.',
      'Reviewed research papers across IEEE Xplore, Google Scholar, and Kaggle to evaluate healthcare NLP techniques, speech recognition systems, and automated clinical note generation.',
      'Analyzed existing models, preprocessing pipelines, and evaluation metrics to guide dataset selection, system design, and iterative development.',
    ],
    technologies: ['LLMs', 'Speech-to-Text', 'Python', 'Healthcare NLP', 'MTSamples', 'Prompt Engineering'],
    motif: 'healthcare',
  },
  {
    id: 'court-llm-prototype',
    title: 'LLM-Based Court Application Prototype',
    type: 'CDAC Applied Research',
    period: 'Jul 2024 – Dec 2024',
    category: 'AI & LLMs',
    summary:
      'Interactive legal document processing prototype evaluating BERT, PaLM, Llama 3.1, and Mixtral 8x7B alongside speech validation and WordCloud analytics in Streamlit.',
    details: [
      'Structured raw legal documents and speech transcripts into clean, validated corpora ready for LLM evaluation.',
      'Built comparative evaluation harnesses comparing transformer families (BERT, PaLM, Llama 3.1, Mixtral 8x7B) on legal language tasks.',
      'Delivered an interactive Streamlit interface demonstrating preprocessing outputs, WordCloud summaries, and model responses.',
    ],
    technologies: ['Agentic AI', 'Llama 3.1', 'Mixtral 8x7B', 'BERT', 'PaLM', 'Streamlit', 'FastAPI'],
    motif: 'court',
  },
  {
    id: 'employee-attendance',
    title: 'Employee Attendance Management System',
    type: 'Professional Project',
    period: 'Oct 2024',
    category: 'MERN & Full-Stack',
    summary:
      'End-to-end workforce operations platform supporting daily punch-in/punch-out logs, leave requests, organizational announcements, and live attendance analytics.',
    details: [
      'Developed using the MERN stack (MongoDB, Express.js, ReactJS, Node.js) with clear separation of RESTful APIs and UI state.',
      'Designed MongoDB schemas for employee profiles, attendance logs, leave request workflows, and team announcements.',
      'Built secure backend APIs and a responsive React dashboard featuring punch-in/punch-out actions and summary analytics.',
      'Validated every endpoint with Postman and maintained documentation and version history via Git.',
    ],
    technologies: ['MongoDB', 'Express.js', 'ReactJS', 'Node.js', 'Postman', 'Git'],
    motif: 'attendance',
  },
  {
    id: 'butterfly-vision',
    title: 'Butterfly Image Classification: CNN vs Traditional ML',
    type: 'Minor Project & Publication',
    period: 'Sep 2024',
    category: 'Machine Learning',
    summary:
      'Comparative computer vision study evaluating Convolutional Neural Networks against Random Forest, KNN, and SVM across curated butterfly species image datasets.',
    details: [
      'Researched and curated publicly available butterfly image datasets sourced from IEEE Xplore, Google Scholar, and Kaggle.',
      'Performed a structured literature review comparing deep CNN architectures with classical ML classifiers (Random Forest, KNN, SVM).',
      'Evaluated feature extraction strategies, dataset balance, and evaluation metrics to guide the final published paper in JETIR.',
    ],
    technologies: ['Python', 'CNNs', 'Random Forest', 'KNN', 'SVM', 'Computer Vision', 'Jupyter'],
    motif: 'vision',
  },
  {
    id: 'mern-login',
    title: 'Secure Authentication Portal (MERN Stack)',
    type: 'Full-Stack Project',
    period: 'Oct 2024',
    category: 'MERN & Full-Stack',
    summary:
      'Full-stack credential authentication service implementing password hashing, Express validation middleware, MongoDB persistence, and real-time client feedback.',
    details: [
      'Built a clean responsive frontend paired with a Node.js and Express.js API handling HTTP validation and authentication flows.',
      'Implemented secure password hashing and credential verification routines before issuing session responses.',
      'Connected frontend forms to backend endpoints for immediate inline validation and error handling.',
    ],
    technologies: ['MongoDB', 'Express.js', 'ReactJS', 'Node.js', 'HTML/CSS', 'JavaScript'],
    motif: 'auth',
  },
  {
    id: 'oracle-sql-data-ops',
    title: 'Enterprise Financials Datafix & Spring Boot Patterns',
    type: 'Data & Backend Engineering',
    period: '2025 – Present',
    category: 'Data & Java',
    summary:
      'Production data engineering workflows across Oracle EBS R12 (AP, AR, GL, Trade Subledger) paired with relational Java, Spring Boot, Hibernate, and JDBC architecture practices.',
    details: [
      'Automated recurring root-cause SQL investigations and concurrent batch monitoring routines for financial ledgers.',
      'Structured relational database access and transactional API layering using Java, Spring Boot, Hibernate, and JDBC.',
      'Applied Jenkins, PuTTY, WinSCP, and SQL Developer in Linux enterprise delivery pipelines.',
    ],
    technologies: ['Java', 'Spring Boot', 'Hibernate', 'JDBC', 'Oracle EBS R12', 'PL/SQL', 'Jenkins'],
    motif: 'data',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-llms',
    title: 'Agentic AI, LLMs & NLP',
    category: 'AI & LLMs',
    description: 'Model evaluation, healthcare/legal text structuring, speech validation, and agentic workflow prototyping.',
    skills: [
      'Large Language Models',
      'Agentic AI Workflows',
      'BERT',
      'PaLM',
      'Llama 3.1',
      'Mixtral 8x7B',
      'Speech-to-Text Pipelines',
      'Streamlit',
      'NLP Preprocessing',
      'WordCloud Generation',
    ],
  },
  {
    id: 'ml-vision',
    title: 'Machine Learning & Vision',
    category: 'AI & LLMs',
    description: 'Supervised learning benchmarks, medical imaging studies, and computer vision evaluation pipelines.',
    skills: [
      'Python',
      'Convolutional Neural Networks (CNN)',
      'Random Forest',
      'K-Nearest Neighbors (KNN)',
      'Support Vector Machines (SVM)',
      'R',
      'MATLAB',
      'Jupyter Notebook',
      'Google Colab',
      'Kaggle',
    ],
  },
  {
    id: 'java-spring',
    title: 'Java, Spring Boot & Languages',
    category: 'Java & Full-Stack',
    description: 'Strongly typed backend services, ORM persistence, object-oriented architecture, and systems programming.',
    skills: ['Java', 'Spring Boot', 'Hibernate', 'JDBC', 'C', 'C++', 'Python', 'JavaScript'],
  },
  {
    id: 'mern-web',
    title: 'MERN Stack & Web APIs',
    category: 'Java & Full-Stack',
    description: 'Responsive full-stack applications with secure REST APIs, authentication, and real-time UI feedback.',
    skills: ['MongoDB', 'Express.js', 'ReactJS', 'Node.js', 'FastAPI', 'REST APIs', 'HTML5', 'CSS3', 'Postman'],
  },
  {
    id: 'data-oracle',
    title: 'Data Engineering & Oracle EBS',
    category: 'Data & Oracle EBS',
    description: 'Enterprise financial systems, SQL root-cause analysis, datafix execution, and batch job monitoring.',
    skills: [
      'Oracle EBS R12 (AP, AR, GL)',
      'Trade Subledger',
      'SQL',
      'PL/SQL',
      'SQL Developer',
      'PostgreSQL',
      'MongoDB',
      'Batch Job Monitoring',
      'Financial Reporting',
      'Data Preprocessing',
    ],
  },
  {
    id: 'devops-tools',
    title: 'DevOps, OS & Management',
    category: 'DevOps & Design',
    description: 'Continuous integration, remote server tooling, collaborative delivery, and UML/UI planning.',
    skills: ['Linux', 'Windows', 'Git', 'Jenkins', 'PuTTY', 'WinSCP', 'VS Code', 'BLACKBOX AI', 'Figma', 'StarUML', 'Jira'],
  },
];

export const ML_STUDIES: MlStudyItem[] = [
  {
    id: 'brain-tumour',
    title: 'Brain Tumour Classification Study',
    domain: 'Medical Imaging · Published in TIJER',
    period: 'Jul 2024',
    models: ['CNN', 'SVM', 'Random Forest', 'Transfer Learning'],
    dataset: 'MRI Brain Tumour Imaging Literature & Public Benchmarks',
    methodology:
      'Systematic comparative analysis evaluating preprocessing, skull stripping, feature extraction, and multi-class tumour classification trade-offs.',
    outcome: 'Peer-reviewed study published in TIJER (Vol. 11, Issue 7, Paper ID: TIJER2407035).',
  },
  {
    id: 'butterfly-cnn',
    title: 'Butterfly Species Classification',
    domain: 'Computer Vision · Published in JETIR',
    period: 'Oct 2024',
    models: ['CNN', 'Random Forest', 'KNN', 'SVM'],
    dataset: 'Publicly Available Butterfly Species Datasets (Kaggle / IEEE)',
    methodology:
      'Benchmarked handcrafted visual descriptors with classical classifiers against end-to-end convolutional representations.',
    outcome: 'Peer-reviewed paper published in JETIR (Vol. 11, Issue 10, Paper ID: JETIR2410409).',
  },
  {
    id: 'mnist-knn',
    title: 'Handwritten Digit Recognition (MNIST)',
    domain: 'Pattern Recognition · Published in QAnalytics',
    period: 'Aug 2024',
    models: ['K-Nearest Neighbors (KNN)', 'Distance Metrics'],
    dataset: 'MNIST Handwritten Digits Dataset',
    methodology:
      'Analyzed pixel normalization, neighborhood size tuning (k-value), and computational complexity of instance-based classification.',
    outcome: 'Published in Journal of Artificial Intelligence and Informatics (Vol. 1, No. 2).',
  },
  {
    id: 'llm-eval-cdac',
    title: 'Transformer & Open-Weight LLM Evaluation',
    domain: 'NLP & Generative AI · CDAC',
    period: 'Jul 2024 – Dec 2024',
    models: ['BERT', 'PaLM', 'Llama 3.1', 'Mixtral 8x7B'],
    dataset: 'Validated Speech Transcripts & Legal Document Corpora',
    methodology:
      'Structured raw domain text, ran speech validation checks, and tested model comprehension and synthesis inside Streamlit prototypes.',
    outcome: 'Contributed foundational data pipelines and benchmarks for an LLM-based court application.',
  },
];

export const RESEARCH_PAPERS: ResearchPaperItem[] = [
  {
    id: 'tijer-brain-tumour',
    title: 'Machine Learning-Based Brain Tumour Classification: A Comprehensive Study',
    journal: 'TIJER — The International Journal of Engineering Research',
    journalShort: 'TIJER',
    issue: 'Volume 11, Issue 7',
    date: 'July 2024',
    paperId: 'TIJER2407035',
    url: 'https://tijer.org/tijer/papers/TIJER2407035.pdf',
    abstract:
      'A comprehensive evaluation of machine learning and deep learning architectures for classifying brain tumours from MRI scans, detailing preprocessing methods, feature extraction workflows, and comparative accuracy trade-offs.',
    keywords: ['Medical Imaging', 'Brain Tumour', 'Machine Learning', 'Deep Learning'],
  },
  {
    id: 'jetir-butterfly',
    title: 'Butterfly Image Classification: A Comparative Analysis of CNN and Traditional Machine Learning Models',
    journal: 'JETIR — Journal of Emerging Technologies and Innovative Research',
    journalShort: 'JETIR',
    issue: 'Volume 11, Issue 10',
    date: 'October 2024',
    paperId: 'JETIR2410409',
    url: 'https://www.jetir.org/papers/JETIR2410409.pdf',
    abstract:
      'Investigates automated butterfly species classification by systematically contrasting Convolutional Neural Networks (CNNs) against classical algorithms including Random Forest, K-Nearest Neighbors, and Support Vector Machines.',
    keywords: ['Computer Vision', 'CNN', 'Random Forest', 'SVM', 'KNN'],
  },
  {
    id: 'qanalytics-mnist',
    title: 'Recognizing Handwritten Digits on MNIST Dataset using KNN Algorithm',
    journal: 'QAnalytics — Journal of Artificial Intelligence and Informatics',
    journalShort: 'QAnalytics JoAII',
    issue: 'Volume 1, No. 2',
    date: 'August 2024',
    paperId: 'JoAII-291',
    url: 'https://qtanalytics.in/publications/index.php/JoAII/article/view/291',
    abstract:
      'Demonstrates handwritten digit recognition over the MNIST benchmark using the K-Nearest Neighbors algorithm, evaluating preprocessing normalization, optimal k-selection, and inference behavior.',
    keywords: ['MNIST', 'KNN', 'Pattern Recognition', 'Classification'],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'medium-space-missions',
    title: 'Analyzing Space Missions with Python: A Step-by-Step Guide',
    category: 'Data Visualization',
    date: 'Jan 12, 2025',
    readTime: '2 min read',
    summary:
      'A Python-based exploratory analysis of a space missions dataset using pandas, matplotlib, seaborn, plotly, and wordcloud.',
    paragraphs: [
      'Data analysis is an essential skill for extracting meaningful insights from datasets. This walkthrough examines a space missions dataset in Python using pandas, matplotlib, seaborn, plotly, and wordcloud.',
      'The workflow begins by importing libraries for data manipulation, visualization, and text analysis, then loading the dataset into a pandas DataFrame and inspecting structure and missing values with .head(), .info(), and .isna().',
      'Missing-value heatmaps and interactive charts help reveal trends across missions clearly while keeping notebook outputs concise and readable.',
    ],
    externalUrl: 'https://medium.com/@1032211306/analyzing-space-missions-with-python-a-step-by-step-guide-725b7d06e8df',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-license-plate-yolo',
    title: 'License Plate Recognition using YOLO and Custom Dataset Visualization',
    category: 'Computer Vision',
    date: 'Jan 11, 2025',
    readTime: '4 min read',
    summary:
      'End-to-end Python implementation of a YOLOv11-based License Plate Recognition model covering dataset preparation, bounding-box visualization, class distribution, training, and inference.',
    paragraphs: [
      'This guide walks through a Python script that builds a YOLO-based License Plate Recognition model alongside custom dataset visualization and analysis utilities.',
      'It explains reading YAML metadata, mapping class indices, parsing YOLO bounding-box labels, drawing rectangles over sampled images, and plotting class imbalance distributions before training.',
      'The pipeline finishes with 10-epoch training, confusion-matrix and loss/precision-recall inspection, and inference visualization with predicted bounding boxes on test images.',
    ],
    externalUrl: 'https://medium.com/@1032211306/license-plate-recognition-using-yolo-and-custom-dataset-visualization-886994c85d61',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-opencv-colab',
    title: 'Exploring Image Processing with OpenCV and Google Colab',
    category: 'Image Processing',
    date: 'Jan 2, 2025',
    readTime: '3 min read',
    summary:
      'Hands-on introduction to image processing techniques with OpenCV in Google Colab, covering reading, writing, displaying, and converting color spaces.',
    paragraphs: [
      'This tutorial introduces practical image processing workflows using OpenCV (opencv-python) inside Google Colab notebooks.',
      'It walks through installing OpenCV, importing cv2, matplotlib.pyplot, and cv2_imshow for Colab rendering, and reading and saving image files with cv2.imread and cv2.imwrite.',
      'Readers follow along with step-by-step examples covering display, manipulation, and conversions between color spaces.',
    ],
    externalUrl: 'https://medium.com/@1032211306/exploring-image-processing-with-opencv-and-google-colab-b75054816b39',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-apple-stock',
    title: 'Exploring Apple Stock Data and Building Prediction Models',
    category: 'Machine Learning',
    date: 'Dec 26, 2024',
    readTime: '4 min read',
    summary:
      'End-to-end exploration of historical Apple stock data (1980–2024) covering EDA, visualization, preprocessing, modeling, and evaluation.',
    paragraphs: [
      'This article walks through an end-to-end process of exploring historical Apple stock market data spanning 1980 to 2024 and building predictive models using machine learning algorithms.',
      'The dataset captures daily opening, closing, high, low, volume traded, and adjusted close values to uncover long-term trends and patterns.',
      'It covers importing EDA and ML tooling, feature scaling, visualization, model training, and evaluation metrics step by step.',
    ],
    externalUrl: 'https://medium.com/@1032211306/exploring-apple-stock-data-and-building-prediction-models-8cf2b3993396',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-drone-detection-vgg16',
    title: 'Drone Detection Using Deep Learning: A VGG16-based Approach for Object Localization',
    category: 'Deep Learning',
    date: 'Dec 25, 2024',
    readTime: '5 min read',
    summary:
      'Building a drone detection and localization model by fine-tuning a pre-trained ImageNet VGG16 convolutional neural network on annotated bounding-box imagery.',
    paragraphs: [
      'As drones expand across surveillance, delivery, and agriculture, detecting and localizing unauthorized drone activity has become an important computer vision challenge.',
      'This guide demonstrates image preprocessing, model construction, fine-tuning a pre-trained VGG16 backbone (ImageNet weights), training, and evaluation.',
      'Each training image pairs with bounding-box annotations (startX, startY, endX, endY) so the network learns both classification and spatial localization.',
    ],
    externalUrl: 'https://medium.com/@1032211306/drone-detection-using-deep-learning-a-vgg16-based-approach-for-object-localization-056b743af44a',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-player-injuries',
    title: 'Analyzing and Visualizing Player Injuries and Team Performance',
    category: 'Data Analytics',
    date: 'Dec 22, 2024',
    readTime: '5 min read',
    summary:
      'Python workflow investigating the impact of player injuries on team performance through data cleaning, statistical analysis, visualization, and machine learning.',
    paragraphs: [
      'This project analyzes how player injuries influence overall team performance using Python, combining statistical analysis, visualization, and machine learning.',
      'It outlines a repeatable sports analytics workflow from importing data tooling and preparing clean features through modeling and confusion-matrix evaluation.',
      'The goal is turning raw injury logs into actionable, data-driven insights for performance optimization.',
    ],
    externalUrl: 'https://medium.com/@1032211306/analyzing-and-visualizing-player-injuries-and-team-performance-99ff5b4f072d',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-sea-animals-cnn',
    title: 'Advanced Sea Animal Classification with Convolutional Neural Networks and Data Augmentation',
    category: 'Deep Learning',
    date: 'Dec 20, 2024',
    readTime: '7 min read',
    summary:
      'Deep learning image classification pipeline using a custom Convolutional Neural Network (CNN) with data augmentation and training callbacks for marine biodiversity datasets.',
    paragraphs: [
      'This project applies Convolutional Neural Networks (CNNs) and data augmentation to classify sea animals from high-resolution imagery for marine biodiversity tasks.',
      'By enriching training sets with augmentation transforms, the model improves generalization and robustness on unseen samples.',
      'The guide walks through keras-preprocessing setup, CNN construction, validation, and performance monitoring callbacks.',
    ],
    externalUrl: 'https://medium.com/@1032211306/advanced-sea-animal-classification-with-convolutional-neural-networks-and-data-augmentation-827e227f43c0',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-underwater-yolov8',
    title: 'Detecting Submerged Objects Underwater: A YOLOv8-Based Object Detection Pipeline',
    category: 'Computer Vision',
    date: 'Dec 19, 2024',
    readTime: '3 min read',
    summary:
      'Custom YOLOv8 object detection pipeline designed to identify and localize submerged objects in challenging underwater lighting and occlusion conditions.',
    paragraphs: [
      'Detecting submerged objects supports marine research, underwater exploration, and environmental monitoring without relying solely on manual inspection or costly sonar hardware.',
      'This project applies YOLOv8 to detect and localize submerged targets in images and video with strong accuracy and speed.',
      'By training on a custom underwater dataset, the pipeline addresses poor lighting and occlusions typical of aquatic environments.',
    ],
    externalUrl: 'https://medium.com/@1032211306/detecting-submerged-objects-underwater-a-yolov8-based-object-detection-pipeline-300fe863bd99',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-boston-xgboost',
    title: 'Predicting Boston House Prices with XGBoost: A Comprehensive Guide',
    category: 'Machine Learning',
    date: 'Dec 18, 2024',
    readTime: '3 min read',
    summary:
      'Complete regression guide on the Boston housing dataset covering EDA, visualization, feature engineering, XGBoost regressor training, and performance evaluation.',
    paragraphs: [
      'Predicting house prices combines feature engineering, exploratory data analysis, and regression evaluation in a classic machine learning benchmark.',
      'Using numpy, pandas, matplotlib, seaborn, scikit-learn, and xgboost, the tutorial progresses from inspecting the dataset to training and evaluating an XGBoost regressor.',
      'Clear code explanations and visuals make the workflow straightforward to adapt to similar tabular regression tasks.',
    ],
    externalUrl: 'https://medium.com/@1032211306/predicting-boston-house-prices-with-xgboost-a-comprehensive-guide-275328d8c5d5',
    externalLabel: 'Read on Medium',
  },
  {
    id: 'medium-used-cars-eda',
    title: 'Comprehensive Analysis and Price Prediction of Used Cars Using EDA and Machine Learning',
    category: 'Exploratory Data Analysis',
    date: 'Dec 17, 2024',
    readTime: '7 min read',
    summary:
      'Detailed exploratory data analysis and price prediction of used cars examining brands, models, pricing trends, visualizations, and Lasso regularization.',
    paragraphs: [
      'This project examines a used-car dataset to uncover brand, model, and pricing trends using Exploratory Data Analysis (EDA) and Machine Learning.',
      'It walks through loading the dataset into a Pandas DataFrame, preserving a safe copy for preprocessing, and visualizing feature relationships step by step.',
      'Regularized regression techniques including Lasso are explored to predict vehicle prices reliably from tabular attributes.',
    ],
    externalUrl: 'https://medium.com/@1032211306/comprehensive-analysis-and-price-prediction-of-used-cars-using-eda-and-machine-learning-143379d30fa1',
    externalLabel: 'Read on Medium',
  },
];

export const COURSES_DATA: CourseItem[] = [
  {
    id: 'mckinsey-forward',
    title: 'McKinsey Forward Learning Program',
    issuer: 'McKinsey & Company',
    period: 'June 2026',
    focus: 'Leadership & Structured Problem Solving',
    description:
      'Applied structured problem-solving, analytical communication, adaptability, and digital resilience frameworks for modern enterprise teams.',
  },
  {
    id: 'oracle-ebs-track',
    title: 'Oracle EBS R12 Financials Operations & PL/SQL',
    issuer: 'Enterprise Practice · Synechron',
    period: '2025 – Present',
    focus: 'AP · AR · GL · Trade Subledger',
    description:
      'Hands-on production mastery of financial subledgers, concurrent program monitoring, batch operations, and authorized SQL datafix execution.',
  },
  {
    id: 'ai-llm-cdac',
    title: 'Applied LLMs, NLP & Speech Data Engineering',
    issuer: 'CDAC Internship Program',
    period: 'Jul 2024 – Dec 2024',
    focus: 'BERT · PaLM · Llama 3.1 · Mixtral 8x7B',
    description:
      'Intensive practical work structuring text corpora, validating speech datasets, and deploying evaluation apps with FastAPI, PostgreSQL, and Streamlit.',
  },
  {
    id: 'java-spring-mern',
    title: 'Java, Spring Boot, Hibernate & MERN Full-Stack Foundations',
    issuer: 'Academic & Project Curriculum · MIT-WPU',
    period: '2021 – 2025',
    focus: 'Full-Stack & Database Systems',
    description:
      'End-to-end training across relational databases, JDBC/Hibernate ORM, REST APIs, Git workflows, Jenkins CI tooling, and React web architecture.',
  },
];

export const HOBBIES_DATA: HobbyItem[] = [
  {
    id: 'reading-books',
    title: 'Reading Books',
    description:
      'Enjoying books on technology, artificial intelligence, science, and personal growth — alongside exploring new research across IEEE Xplore, Google Scholar, and Kaggle.',
    image: '/src/assets/images/hobby_reading_1798177495738.jpg',
    imageAlt: 'Open hardcover book and neat stack of books beside a warm brass desk lamp',
    motif: 'reading',
  },
  {
    id: 'table-tennis',
    title: 'Playing Table Tennis',
    description:
      'Sharp reflexes, spin control, and fast-paced rallies that keep focus razor-sharp and bring friendly competition off the screen.',
    image: '/src/assets/images/hobby_table_tennis_1798177494405.jpg',
    imageAlt: 'Table tennis paddle and white ping pong balls on a dark blue indoor table',
    motif: 'table-tennis',
  },
  {
    id: 'chess',
    title: 'Chess',
    description:
      'Calculating tactical combinations, reading endgame positions, and practicing calm strategic thinking one move at a time.',
    image: '/src/assets/images/hobby_chess_1798177493895.jpg',
    imageAlt: 'Handcrafted wooden chessboard with knight and queen under warm studio lighting',
    motif: 'chess',
  },
  {
    id: 'badminton',
    title: 'Badminton',
    description:
      'Staying active through energetic singles and doubles matches that build agility, stamina, and quick court awareness.',
    image: '/src/assets/images/hobby_badminton_1798177495269.jpg',
    imageAlt: 'Black carbon-fiber badminton racket and feathered shuttlecock on an indoor court line',
    motif: 'badminton',
  },
  {
    id: 'building-apps',
    title: 'Weekend Prototyping',
    description:
      'Experimenting with full-stack tools, interactive 3D web experiences, and agentic automation workflows.',
    image: '/src/assets/images/hobby_prototyping_1798177518878.jpg',
    imageAlt: 'Closed space-gray laptop next to an open engineering sketchbook and brass pen on an oak desk',
    motif: 'code',
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking & Community',
    description:
      'Sharing ideas on stage (Bharatiya Vidyapeeth University) and volunteering to teach foundational mathematics to school students at Ralegan Siddhi.',
    image: '/src/assets/images/hobby_speaking_1798177494687.jpg',
    imageAlt: 'Wooden stage podium and microphone illuminated in a calm auditorium',
    motif: 'speaking',
  },
];

export const AWARDS_DATA: AwardItem[] = [
  {
    id: 'reliability-award',
    title: 'Reliability Award',
    organization: 'Synechron',
    date: 'May 2026',
    category: 'Award',
    description: 'Recognized for dependable production support, disciplined root-cause analysis, and consistent enterprise delivery.',
  },
  {
    id: 'student-achiever',
    title: 'Student Achiever Award',
    organization: 'MIT World Peace University',
    date: 'May 2025',
    category: 'Award',
    description: 'Honored among the top 40 students in college for academic excellence, published research, and leadership.',
  },
  {
    id: 'hackathon-winner',
    title: 'AI/ML Hackathon Winner',
    organization: 'Boston University & George Washington University',
    date: 'November 2024',
    category: 'Hackathon',
    description: 'Won the AI/ML Hackathon through rapid machine learning prototyping, clear analytical storytelling, and teamwork.',
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking Participant',
    organization: 'Bharatiya Vidyapeeth University',
    date: 'January 2025',
    category: 'Leadership',
    description: 'Represented technical and general communication skills on stage at the university public speaking forum.',
  },
  {
    id: 'volunteer-ralegan',
    title: 'Community Service Volunteer',
    organization: 'Ralegan Siddhi Initiative',
    date: 'February 2025',
    category: 'Community',
    description: 'Taught foundational mathematics to school students as part of a dedicated community education program.',
  },
  {
    id: 'csi-tech-head',
    title: 'Technical Head',
    organization: 'Computer Society of India (CSI), MIT-WPU',
    date: 'August 2022',
    category: 'Leadership',
    description: 'Led technical initiatives, peer workshops, and student engineering activities for the campus CSI chapter.',
  },
  {
    id: 'brainathon',
    title: 'Brainathon Prize Recipient',
    organization: 'School Level Competition',
    date: 'April 2019',
    category: 'Award',
    description: 'Awarded for analytical reasoning and problem-solving performance during the annual Brainathon competition.',
  },
];
