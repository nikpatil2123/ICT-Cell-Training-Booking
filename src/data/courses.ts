import excelImg from '../assets/excel.jpeg';
import advancesExcelImg from '../assets/advancesexcel.png';
import mentimeterImg from '../assets/mentimeter.jpg';
import powerBiImg from '../assets/powerbi.jpeg';
import smartboardImg from '../assets/smartboard.jpg';
import lmsImg from '../assets/lms.png';
import examImg from '../assets/exam.png';
import latexImg from '../assets/latex.png';
import bookImg from '../assets/image.png';
import econtentImg from '../assets/econtent.png';
export interface Course {
  id: string;
  title: string;
  category: 'Data Analytics' | 'LMS Modules' | 'Digital & Academic Writing' | 'AI & Content Creation' | 'Classroom Tech' | 'Smart Board';
  shortDescription: string;
  longDescription: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string[];
  learnings: string[];
  syllabus: { title: string; topics: string[] }[];
  icon: string;
  imageUrl?: string;
  rating: number;
  reviewsCount: number;
  estimatedHours: number;
  trainer: {
    name: string;
    role: string;
    avatar: string;
  };
}

export const coursesData: Course[] = [
  {
    id: 'power-bi-basic',
    imageUrl: powerBiImg,
    title: 'Power BI (Basic)',
    category: 'Data Analytics',
    shortDescription: 'Master the fundamentals of data modeling, visualization, and building interactive business intelligence reports.',
    longDescription: 'Learn how to transform raw data into interactive, actionable dashboards using Power BI. This course covers everything from connecting to data sources and simple ETL processes in Power Query, to building basic relationships, utilizing essential DAX calculations, and designing clean, impactful layouts.',
    duration: '2 Weeks (12 Hours)',
    level: 'Beginner',
    prerequisites: ['Basic familiarity with spreadsheets and tabular data.'],
    learnings: [
      'Import and transform data from diverse files and databases',
      'Build relational data models using Power Query and Power BI Desktop',
      'Write basic DAX formulas (SUM, CALCULATE, DIVIDE, RELATED)',
      'Create stunning dashboards using native visuals (bar charts, KPIs, slicers, tables)',
      'Publish reports and set up automated data refreshes'
    ],
    syllabus: [
      { title: 'Module 1: Introduction & Data Ingestion', topics: ['Power BI Desktop Overview', 'Connecting to CSV, Excel, and Web data', 'Introduction to Power Query Editor'] },
      { title: 'Module 2: Data Modeling Fundamentals', topics: ['Star Schemas & Table Relationships', 'Managing active/inactive relationships', 'Calculated Columns vs Measures'] },
      { title: 'Module 3: Basic DAX & Visual Design', topics: ['Writing your first measures', 'Visual selection & layout principles', 'Applying filters and slicers'] },
      { title: 'Module 4: Sharing & Collaboration', topics: ['Publishing to Power BI Service', 'Setting up basic workspaces', 'Exporting to PDF and PowerPoint'] }
    ],
    icon: 'BarChart2',
    rating: 4.8,
    reviewsCount: 142,
    estimatedHours: 12,
    trainer: {
      name: 'Sarah Jenkins',
      role: 'Principal BI Architect',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'lms-course-module',
    imageUrl: lmsImg,
    title: 'LMS Course Module',
    category: 'LMS Modules',
    shortDescription: 'Design and structure digital classrooms, structure interactive lessons, and manage user paths inside an LMS.',
    longDescription: 'Understand how to configure modern Learning Management Systems to deliver highly structured educational content. Learn best practices for content hierarchy, SCORM integration, adaptive learning paths, tracking progress, and delivering a seamless student experience.',
    duration: '1 Week (6 Hours)',
    level: 'Intermediate',
    prerequisites: ['Basic computer proficiency', 'Familiarity with online education structures.'],
    learnings: [
      'Structure digital syllabus chapters, modules, and learning tracks',
      'Integrate multimedia assets, external links, and embedded videos',
      'Set up conditional progress gates and prerequisites',
      'Export and import SCORM and xAPI course packages',
      'Configure student tracking, logs, and completion certificates'
    ],
    syllabus: [
      { title: 'Module 1: LMS Architecture & Formats', topics: ['Course formats (Weekly vs Topics)', 'SCORM 1.2 vs 2004 differences', 'Navigation settings'] },
      { title: 'Module 2: Content Delivery & Assets', topics: ['Designing rich HTML pages', 'Embedding multimedia files', 'Resource restrictions & hidden files'] },
      { title: 'Module 3: Adaptive Paths & Progression', topics: ['Conditional access rules', 'Activity completion tracking', 'Course completion triggers'] }
    ],
    icon: 'BookOpen',
    rating: 4.6,
    reviewsCount: 89,
    estimatedHours: 6,
    trainer: {
      name: 'David Vance',
      role: 'E-Learning Development Lead',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'lms-exam-module',
    imageUrl: examImg,
    title: 'LMS Exam Module',
    category: 'LMS Modules',
    shortDescription: 'Create secure, randomized question banks, configure proctoring settings, and design digital assessments.',
    longDescription: 'Master the creation of online assessments. This course details the creation of robust question banks (multiple-choice, short answer, matching, drag-and-drop), randomizing variables, preventing cheating, setting timed sessions, configuring grade books, and setting up automated rubric evaluations.',
    duration: '1 Week (5 Hours)',
    level: 'Intermediate',
    prerequisites: ['Prior experience navigating an LMS interface.'],
    learnings: [
      'Organize layered question banks with difficulty tagging',
      'Construct random exam builders that prevent collusion',
      'Implement time restrictions, strict attempts, and grace periods',
      'Set up advanced question formats (drag-and-drop, regex match)',
      'Sync examinations with gradebooks and weight calculations'
    ],
    syllabus: [
      { title: 'Module 1: Question Bank Management', topics: ['Categories and tags', 'Importing Aiken/GIFT text formats', 'Writing complex multi-part questions'] },
      { title: 'Module 2: Assessment Construction & Security', topics: ['Randomized pull strategies', 'Browser locks & IP restrictions', 'Timing, overlays and review settings'] },
      { title: 'Module 3: Grading & Analytics', topics: ['Gradebook weights & scales', 'Analyzing item difficulty & discrimination indexes', 'Manual overrides & feedback loops'] }
    ],
    icon: 'Award',
    rating: 4.7,
    reviewsCount: 74,
    estimatedHours: 5,
    trainer: {
      name: 'Elena Rostova',
      role: 'Educational Assessment Specialist',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'lms-classroom-module',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    title: 'LMS Classroom Module',
    category: 'LMS Modules',
    shortDescription: 'Manage hybrid classrooms, schedule synchronous virtual sessions, and track attendance.',
    longDescription: 'A practical deep-dive into blending physical classrooms and digital LMS workflows. Learn to configure hybrid sessions, synchronize events with calendars, manage student cohorts, trigger automated alerts, track virtual/physical attendance, and foster active forum debates.',
    duration: '3 Days (4 Hours)',
    level: 'Beginner',
    prerequisites: ['None.'],
    learnings: [
      'Synchronize Zoom/Teams with LMS calendars',
      'Manage cohorts, user groups, and guest roles',
      'Configure auto-reminders and push notifications',
      'Record, organize, and catalog live classroom sessions',
      'Moderate discussion forums and track student participation'
    ],
    syllabus: [
      { title: 'Module 1: Cohort Setup & Groupings', topics: ['Creating dynamic user groups', 'Grouping restrictions on assignments', 'Role permissions'] },
      { title: 'Module 2: Synchronous Integrations', topics: ['Virtual meeting integrations (Teams/Zoom)', 'Event reminders', 'Attendance logs and reports'] },
      { title: 'Module 3: Asynchronous Cohort Activities', topics: ['Forum moderation models', 'Peer assessment workshops', 'Group submission settings'] }
    ],
    icon: 'Users',
    rating: 4.5,
    reviewsCount: 61,
    estimatedHours: 4,
    trainer: {
      name: 'David Vance',
      role: 'E-Learning Development Lead',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'e-content',
    imageUrl: econtentImg,
    title: 'E-Content',
    category: 'AI & Content Creation',
    shortDescription: 'Produce professional digital learning materials, interactive PDFs, and micro-learning modules.',
    longDescription: 'Design digital learning materials that captivate attention. This training program teaches instructional design principles for screen-based reading, asset curation, creating interactive documents, optimizing file sizes for fast loading, and styling interactive self-study guidebooks.',
    duration: '2 Weeks (10 Hours)',
    level: 'Intermediate',
    prerequisites: ['Basic graphic design awareness', 'Familiarity with word processors.'],
    learnings: [
      'Apply solid instructional design models (ADDIE/Gagne)',
      'Create interactive PDFs, infographics, and checklists',
      'Optimize media assets (SVG/WebP) for digital web delivery',
      'Create screen-friendly reading layouts with clean grids',
      'Design accessible documents (WCAG 2.1 compliance)'
    ],
    syllabus: [
      { title: 'Module 1: Principles of Instructional Design', topics: ['Visual hierarchy & cognitive load', 'Writing for the digital learner', 'Asset curation strategies'] },
      { title: 'Module 2: Interactive Asset Creation', topics: ['Designing interactive slides', 'Creating micro-learning videos', 'Infographics and worksheets'] },
      { title: 'Module 3: Accessibility & Optimization', topics: ['Contrast ratios & screen readers', 'File compressing & asset hosting', 'Copyright & Creative Commons licensing'] }
    ],
    icon: 'Layers',
    rating: 4.7,
    reviewsCount: 112,
    estimatedHours: 10,
    trainer: {
      name: 'Maya Lin',
      role: 'Instructional Experience Director',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'tableau',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    title: 'Tableau',
    category: 'Data Analytics',
    shortDescription: 'Create interactive visualization dashboards and perform deep statistical analysis on large datasets.',
    longDescription: 'Dive deep into visual analytics with Tableau. Learn to connect to various databases, create detailed maps, construct complex charts (scatter plots, heatmaps, Gantt charts), construct visual hierarchies, build custom calculations, and publish dashboards with interactive filters and tooltips.',
    duration: '2 Weeks (14 Hours)',
    level: 'Intermediate',
    prerequisites: ['Understanding of basic data relationships (joins/unions)'],
    learnings: [
      'Create custom visualizations (dual-axis charts, bullet graphs)',
      'Write LOD (Level of Detail) expressions and table calculations',
      'Build dynamic maps with custom shape layers and geocoding',
      'Establish interactive dashboard actions (filter, highlight, URL)',
      'Perform data storytelling and structure professional storyboards'
    ],
    syllabus: [
      { title: 'Module 1: Tableau Interface & Data Preparation', topics: ['Dimensions vs Measures', 'Data joins, blends, and relationships', 'Sorting & grouping data'] },
      { title: 'Module 2: Advanced Visualizations', topics: ['Histograms, box plots, and scatter plots', 'Geographical mappings', 'Calculated fields and parameters'] },
      { title: 'Module 3: Calculations & Filters', topics: ['Table calculations vs LOD expressions', 'Context filters and cascading filters', 'Sets and groups'] },
      { title: 'Module 4: Dashboards & Storytelling', topics: ['Visual layout best practices', 'Dashboard actions & interactivity', 'Publishing and sharing dashboards'] }
    ],
    icon: 'PieChart',
    rating: 4.9,
    reviewsCount: 153,
    estimatedHours: 14,
    trainer: {
      name: 'Sarah Jenkins',
      role: 'Principal BI Architect',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'mentimeter',
    imageUrl: mentimeterImg,
    title: 'Mentimeter',
    category: 'Classroom Tech',
    shortDescription: 'Engage audience members during live sessions using interactive polls, quizzes, and word clouds.',
    longDescription: 'Turn passive audiences into active participants. This class shows you how to design dynamic, interactive presentations in Mentimeter. Learn how to configure word clouds, live quizzes with leaderboards, interactive QA panels, scale questions, and analyze audience response metrics.',
    duration: '2 Days (3 Hours)',
    level: 'Beginner',
    prerequisites: ['None.'],
    learnings: [
      'Construct interactive slides (polls, Q&As, scales, word clouds)',
      'Manage pacing and screen broadcasts during live presentations',
      'Build competitive trivia quizzes with sound effects and timers',
      'Export and analyze historical audience participation data',
      'Integrate Mentimeter slides into Zoom, PowerPoint, or Keynote'
    ],
    syllabus: [
      { title: 'Module 1: Interactive Question Types', topics: ['Multiple choice vs Word Clouds', 'Structuring survey scales', 'Open-ended feedback slides'] },
      { title: 'Module 2: Hosting Live Sessions', topics: ['QR codes and participant pin entries', 'Moderating live comments', 'Presenter vs Audience pace control'] },
      { title: 'Module 3: Integration & Reporting', topics: ['PowerPoint plugin configuration', 'Exporting responses to Excel', 'Visualizing analytics reports'] }
    ],
    icon: 'Tv',
    rating: 4.4,
    reviewsCount: 95,
    estimatedHours: 3,
    trainer: {
      name: 'James Corden',
      role: 'Professional Presentation Coach',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'obs-studio',
    imageUrl: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80',
    title: 'OBS Studio',
    category: 'AI & Content Creation',
    shortDescription: 'Configure screen capture, camera overlays, professional scene transitions, and audio filters.',
    longDescription: 'Produce professional-looking streams and recorded lessons using Open Broadcaster Software (OBS). Master scene setups, camera sources, desktop capture, chroma keying (green screen), system and microphone audio processing, hotkeys, and profile setup for high-fidelity output.',
    duration: '1 Week (8 Hours)',
    level: 'Intermediate',
    prerequisites: ['Medium performance computer (Windows or Mac).'],
    learnings: [
      'Establish custom scenes mixing screen captures and camera feeds',
      'Implement audio filters (noise gates, compressors, limiters)',
      'Configure chroma keying and virtual cameras for Zoom/Teams',
      'Create overlays, lower thirds, and interactive overlays',
      'Optimize recording settings (bitrates, encoders) for editing'
    ],
    syllabus: [
      { title: 'Module 1: Interface & Sources', topics: ['Understanding the OBS canvas', 'Adding video capture devices and window captures', 'Ordering and nesting sources'] },
      { title: 'Module 2: Audio Engineering in OBS', topics: ['Separating audio channels', 'Adding noise suppression and gains', 'Sync offsets for microphones'] },
      { title: 'Module 3: Advanced Layouts & Virtual Camera', topics: ['Creating scene transitions', 'Using virtual camera for live software calls', 'Configuring profiles and hotkeys'] }
    ],
    icon: 'Video',
    rating: 4.8,
    reviewsCount: 130,
    estimatedHours: 8,
    trainer: {
      name: 'Marcus Brody',
      role: 'AV Broadcast Specialist',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'basic-excel',
    imageUrl: excelImg,
    title: 'Basic Excel',
    category: 'Data Analytics',
    shortDescription: 'Learn essential spreadsheet functions, data entry, formatting rules, and simple formulas.',
    longDescription: 'Get started with Microsoft Excel. This course establishes solid foundations in data entry, cell formatting, grid navigation, basic math equations, absolute vs relative references, basic text operations, sorting and filtering data, and generating clean charts.',
    duration: '1 Week (8 Hours)',
    level: 'Beginner',
    prerequisites: ['None.'],
    learnings: [
      'Navigate Excel grids, sheets, and workbook files',
      'Write simple formulas (SUM, AVERAGE, COUNT, MIN, MAX)',
      'Apply relative ($) and absolute references correctly',
      'Format spreadsheets (borders, colors, numbers, dates)',
      'Create bar, line, and pie charts with titles and legends'
    ],
    syllabus: [
      { title: 'Module 1: Excel Interface & Navigation', topics: ['The Excel ribbon and commands', 'Cell coordinates and selections', 'Entering text, numbers, and dates'] },
      { title: 'Module 2: Basic Mathematics & Formulas', topics: ['Writing formulas using arithmetic operators', 'Using SUM, AVERAGE, and COUNT', 'Understanding cell references'] },
      { title: 'Module 3: Data Formatting & Sorting', topics: ['Table styling and alignment', 'Filtering datasets', 'Conditional formatting basics'] }
    ],
    icon: 'FileSpreadsheet',
    rating: 4.7,
    reviewsCount: 218,
    estimatedHours: 8,
    trainer: {
      name: 'Linda Martinez',
      role: 'Lead Financial Systems Trainer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'advanced-excel',
    imageUrl: advancesExcelImg,
    title: 'Advanced Excel',
    category: 'Data Analytics',
    shortDescription: 'Master complex lookup functions, nested logic, Pivot Tables, and automated macros.',
    longDescription: 'Unleash the full computational power of Excel. Learn to create multi-layered nested logic (IF, AND, OR), lookups (VLOOKUP, INDEX/MATCH, XLOOKUP), build interactive pivot tables with slicers, apply advanced data validation rules, and record simple VBA macros to automate redundant workflows.',
    duration: '2 Weeks (12 Hours)',
    level: 'Advanced',
    prerequisites: ['Basic Excel skills (formulas, charts, sorting).'],
    learnings: [
      'Write complex lookup models (XLOOKUP, INDEX, MATCH, OFFSET)',
      'Build dynamic Pivot Tables with calculated fields and slicers',
      'Construct logical loops and nested formulas (IFERROR, IFS)',
      'Implement data validation checks and spreadsheet protections',
      'Record and edit simple VBA macros to speed up redundant tasks'
    ],
    syllabus: [
      { title: 'Module 1: Advanced Formula Construction', topics: ['XLOOKUP vs INDEX/MATCH', 'Nested logic and array functions', 'Text cleansing formulas (MID, SEARCH, SUBSTITUTE)'] },
      { title: 'Module 2: Pivot Tables & Analytical Views', topics: ['Creating Pivot Tables from scratch', 'Grouping dates and numbers', 'Calculated fields and items', 'Slicers and timelines'] },
      { title: 'Module 3: Data Integrity & Automation', topics: ['Data validation rules', 'What-If Analysis (Goal Seek, Scenario Manager)', 'Introduction to Macros and VBA editor'] }
    ],
    icon: 'Table',
    rating: 4.9,
    reviewsCount: 312,
    estimatedHours: 12,
    trainer: {
      name: 'Linda Martinez',
      role: 'Lead Financial Systems Trainer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'latex',
    imageUrl: latexImg,
    title: 'Latex',
    category: 'Digital & Academic Writing',
    shortDescription: 'Typeset scientific documents, format equations, manage bibliographies, and structure academic papers.',
    longDescription: 'Stop fighting word processor alignments and compile beautiful papers using LaTeX. This class covers structuring academic papers, setting up advanced mathematical equations, organizing references with BibTeX, compiling tables, configuring page layouts, and using collaborative tools like Overleaf.',
    duration: '1 Week (6 Hours)',
    level: 'Beginner',
    prerequisites: ['None.'],
    learnings: [
      'Configure LaTeX environments locally and on Overleaf',
      'Typeset complex mathematical equations and symbols',
      'Auto-generate bibliographies using BibTeX or BibLaTeX',
      'Create and format aligned tables, matrices, and figure grids',
      'Create presentations using the Beamer document class'
    ],
    syllabus: [
      { title: 'Module 1: Setup & Basic Syntax', topics: ['Overleaf environment setup', 'Preamble, packages, and compiling', 'Document structures (sections, abstract)'] },
      { title: 'Module 2: Mathematics & Tables', topics: ['In-line vs Block equations', 'Aligning multi-line proofs', 'Creating matrices and tables'] },
      { title: 'Module 3: Citations & Compilation', topics: ['BibTeX referencing', 'Figure captions and labels', 'Cross-referencing sections'] }
    ],
    icon: 'FileText',
    rating: 4.6,
    reviewsCount: 88,
    estimatedHours: 6,
    trainer: {
      name: 'Dr. Raymond Holt',
      role: 'Academic Publishing Advisor',
      avatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'ai-tools-research',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    title: 'AI Tools for Research',
    category: 'Digital & Academic Writing',
    shortDescription: 'Use AI tools for literature reviews, paper analysis, and structuring research queries.',
    longDescription: 'Boost academic research speed responsibly with AI. Learn to formulate effective research queries, use AI literature maps (Consensus, Elicit, Research Rabbit), summarize heavy academic PDFs, automate reference collection, and maintain research integrity and safety protocols.',
    duration: '1 Week (6 Hours)',
    level: 'Beginner',
    prerequisites: ['Prior research experience or university level study.'],
    learnings: [
      'Perform AI-assisted literature searches with verifiable citations',
      'Summarize complex research papers and extract methodologies',
      'Build interactive literature maps connecting research papers',
      'Structure prompt templates for academic peer-review tasks',
      'Implement strict ethical guidelines for AI use in academic publishing'
    ],
    syllabus: [
      { title: 'Module 1: Literature Mapping & AI Discovery', topics: ['Semantic search vs keyword search', 'Using Elicit & Consensus for summaries', 'Visualizing citation maps (Research Rabbit)'] },
      { title: 'Module 2: Analysis & Information Extraction', topics: ['Chatting with PDFs responsibly', 'Extracting tables and comparisons', 'Writing synthesis drafts'] },
      { title: 'Module 3: Ethics & Bias in Academic AI', topics: ['AI detection and plagiarism checks', 'Verifying citations to prevent hallucinations', 'Journal policy declarations'] }
    ],
    icon: 'Search',
    rating: 4.8,
    reviewsCount: 165,
    estimatedHours: 6,
    trainer: {
      name: 'Dr. Raymond Holt',
      role: 'Academic Publishing Advisor',
      avatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'digital-book-creation',
    imageUrl: bookImg,
    title: 'Digital Book Creation and Publishing',
    category: 'AI & Content Creation',
    shortDescription: 'Write, design, and compile e-books in EPUB/MOBI formats and publish to Kindle/Kobo.',
    longDescription: 'Take your book manuscript from draft to store shelves. Learn layout rules for various devices, generate EPUB formatting, configure TOCs, embed metadata, design book covers, and register ISBN numbers for self-publishing channels like Kindle Direct Publishing.',
    duration: '2 Weeks (10 Hours)',
    level: 'Intermediate',
    prerequisites: ['Completed draft or idea for a book.'],
    learnings: [
      'Create responsive EPUB and fixed-layout digital books',
      'Format headings, page-breaks, and drop caps for e-readers',
      'Design book covers utilizing canvas tools',
      'Embed metadata, copyright notices, and ISBN tracking',
      'Navigate KDP (Kindle) and Smashwords upload dashboards'
    ],
    syllabus: [
      { title: 'Module 1: Formatting & E-Book Standards', topics: ['EPUB vs PDF vs MOBI formats', 'Stylesheets for e-readers', 'Creating dynamic Tables of Contents'] },
      { title: 'Module 2: Cover Design & Imagery', topics: ['Color spaces (RGB vs CMYK)', 'Typography matching book genres', 'Optimizing visual chapters'] },
      { title: 'Module 3: Distribution & Marketing', topics: ['Configuring Kindle Direct Publishing', 'Pricing strategies and royalties', 'Metadata SEO optimization'] }
    ],
    icon: 'Book',
    rating: 4.7,
    reviewsCount: 84,
    estimatedHours: 10,
    trainer: {
      name: 'Maya Lin',
      role: 'Instructional Experience Director',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'ai-portfolio-dev',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    title: 'AI-Powered Portfolio Website Development using AI Tools',
    category: 'AI & Content Creation',
    shortDescription: 'Construct a stunning, responsive portfolio website using AI layout generation tools.',
    longDescription: 'Build and deploy a professional portfolio website in hours instead of weeks. Learn to prompt design assistants, wireframe layouts, generate customized copy, integrate contact forms, configure custom domains, and deploy sites using Vercel, Netlify, or Github Pages.',
    duration: '1 Week (8 Hours)',
    level: 'Beginner',
    prerequisites: ['None.'],
    learnings: [
      'Prompt AI page builders to construct layouts',
      'Optimize layout wireframes using conversational instructions',
      'Customize CSS elements and layout options manually',
      'Setup custom contact forms and web links without databases',
      'Host websites for free on modern static hosting platforms'
    ],
    syllabus: [
      { title: 'Module 1: Concept & AI Wireframing', topics: ['Determining portfolio sections', 'Generating copy and prompts', 'Using V0 or bolt.new for skeleton drafts'] },
      { title: 'Module 2: Customization & Fine-Tuning', topics: ['Editing HTML/CSS blocks', 'Integrating interactive links', 'Setting up SEO tags'] },
      { title: 'Module 3: Deployment & Domain Linking', topics: ['GitHub repositories setups', 'Deploying to Vercel/GitHub Pages', 'Connecting custom domains'] }
    ],
    icon: 'Globe',
    rating: 4.9,
    reviewsCount: 195,
    estimatedHours: 8,
    trainer: {
      name: 'Marcus Brody',
      role: 'AV Broadcast Specialist',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'smart-board',
    imageUrl: smartboardImg,
    title: 'Smart Board',
    category: 'Smart Board',
    shortDescription: 'Utilize interactive smart boards, screen sharing, annotation tools, and educational games.',
    longDescription: 'Turn your blackboard lessons into interactive experiences. Learn to navigate Smart Board systems, use digital ink and overlays, configure multi-touch group work, create interactive learning games, integrate mobile devices, and maintain board hardware settings.',
    duration: '3 Days (4 Hours)',
    level: 'Beginner',
    prerequisites: ['Access to an interactive board or simulator.'],
    learnings: [
      'Navigate smart board interfaces and configure calibration settings',
      'Utilize digital ink annotation toolsets over active programs',
      'Launch interactive quizzes and math/spelling board games',
      'Cast mobile and tablet screens to the board with permissions',
      'Save, export, and email whiteboard sessions directly to students'
    ],
    syllabus: [
      { title: 'Module 1: Smart Board Interfaces', topics: ['Input sources & calibrations', 'Pen types and eraser configurations', 'Setting up floating toolbars'] },
      { title: 'Module 2: Interactive Apps & Overlays', topics: ['Using native annotation layers', 'Creating gamified classroom trivia', 'Configuring canvas backgrounds'] },
      { title: 'Module 3: Device Syncing & Sharing', topics: ['Connecting student iPads/Chromebooks', 'Broadcasting the Smart Board screen', 'Exporting to PDF and LMS'] }
    ],
    icon: 'Monitor',
    rating: 4.5,
    reviewsCount: 68,
    estimatedHours: 4,
    trainer: {
      name: 'James Corden',
      role: 'Professional Presentation Coach',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120'
    }
  }
];
