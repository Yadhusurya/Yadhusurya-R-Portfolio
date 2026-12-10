export type ProjectCategory = 'all' | 'analytics' | 'robotics';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  stack: string[];
  year: string;
  summary: string;
  impactPoints: string[];
  visualType:
    | 'superstore'
    | 'blinkit'
    | 'ecommerce'
    | 'braking-hardware'
    | 'sih-webapp';
  featuredSpan?: boolean;
  metrics: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  location: string;
  kind: 'Internship' | 'Workshop';
  highlight: string;
  details: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  proficiency: number;
  items: string[];
  focus: string;
}

export interface ArsenalTool {
  id: string;
  name: string;
  code: string;
  role: string;
}

export type CertificationCategory =
  | 'all'
  | 'hackathons'
  | 'analytics'
  | 'engineering';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  category: Exclude<CertificationCategory, 'all'>;
}

export const PROFILE = {
  fullName: 'Yadhusurya R',
  displayFirst: 'YADHUSURYA',
  displayLast: 'R',
  title: 'Computer Science Engineer',
  introHeadline: 'THE DATA ANALYST & SYSTEMS ENGINEER YOU NEED',
  subtitle: 'Data Analytics · Power BI · ROS Robotics · UI/UX Design',
  summary:
    'Computer Science Engineering student with hands-on skills in Data Analysis, UI/UX Design, and ROS backed by a strong programming foundation in C, C++, and Python. Experienced in delivering Power BI dashboards and data analytics solutions through two industry internships, and skilled at coordinating teams to take technical projects from concept to delivery.',
  phone: '+91 93639-17417',
  phoneHref: 'tel:+919363917417',
  email: 'yadhuofficial03@gmail.com',
  emailHref: 'mailto:yadhuofficial03@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/yadhusurya-r',
  linkedinLabel: 'linkedin.com/in/yadhusurya-r',
  githubUrl: 'https://github.com/Yadhusurya',
  githubLabel: 'github.com/Yadhusurya',
  location: 'Coimbatore, Tamil Nadu, India',
  spokenLanguages: ['Tamil', 'English', 'Malayalam'],
};

export const HERO_STATS = [
  {
    id: 'cgpa',
    value: '8.5',
    suffix: '/10',
    label: 'B.E. CSE Academic CGPA',
    context: 'Sri Ramakrishna Institute of Technology',
  },
  {
    id: 'projects',
    value: '05',
    suffix: '+',
    label: 'BI & Robotics Systems Built',
    context: 'Power BI · ROS · Embedded IoT',
  },
  {
    id: 'certs',
    value: '21',
    suffix: '+',
    label: 'Certifications & Hackathons',
    context: 'Oracle · Microsoft · IIT Bombay · MLH',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'global-superstore',
    title: 'Global Superstore Sales & Profit Performance Dashboard',
    shortTitle: 'Global Superstore BI',
    category: 'analytics',
    categoryLabel: 'Power BI Analytics',
    stack: ['Power BI', 'DAX', 'Power Query', 'Data Modeling'],
    year: '2011–2014 Dataset',
    summary:
      'Interactive Power BI executive dashboard analyzing global retail operations across multi-year sales, profit growth, and customer segments.',
    impactPoints: [
      'Visualized 4-year retail trajectories (2011–2014) across global regions, product hierarchies, and profit margins.',
      'Built dynamic DAX KPIs for YoY growth, segment profitability, and discount sensitivity.',
      'Enabled interactive drill-through filtering for executive decision support across Consumer, Corporate, and Home Office tiers.',
    ],
    visualType: 'superstore',
    metrics: [
      { label: 'Time Horizon', value: '4 Years' },
      { label: 'Segments', value: '3 Core Tiers' },
      { label: 'Platform', value: 'Power BI' },
    ],
  },
  {
    id: 'blinkit-grocery',
    title: 'Blinkit Grocery Analytics & Sales Performance Dashboard',
    shortTitle: 'Blinkit Grocery Analytics',
    category: 'analytics',
    categoryLabel: 'Quick-Commerce BI',
    stack: ['Power BI', 'KPI Design', 'ETL', 'SQL'],
    year: 'Quick Commerce',
    summary:
      'Interactive Power BI analytics suite dissecting quick-commerce sales velocity, customer ratings, and inventory distribution across outlet tiers.',
    impactPoints: [
      'Analyzed outlet performance across Tier 1, Tier 2, and Tier 3 retail geographies and store footprints.',
      'Mapped product category mix, fat-content SKU breakdowns, and customer satisfaction ratings.',
      'Structured clean Power Query transformations for fast slice-and-dice inventory diagnostics.',
    ],
    visualType: 'blinkit',
    metrics: [
      { label: 'Location Scope', value: '3 Outlet Tiers' },
      { label: 'Focus', value: 'Sales & Ratings' },
      { label: 'Platform', value: 'Power BI' },
    ],
  },
  {
    id: 'ecommerce-executive',
    title: 'E-Commerce Executive Performance Analysis Dashboard',
    shortTitle: 'E-Commerce Executive BI',
    category: 'analytics',
    categoryLabel: 'Multi-Page Executive BI',
    stack: ['Power BI', 'DAX', 'Data Analysis', 'Excel'],
    year: 'Marketplace Analytics',
    summary:
      'Multi-page Power BI executive dashboard uncovering marketplace sales trends, delivery SLA performance, customer satisfaction, and payment behavior.',
    impactPoints: [
      'Architected multi-page executive views linking order fulfillment lead times with review scores.',
      'Tracked seller performance benchmarks, regional demand hotspots, and payment method shares.',
      'Synthesized operational bottlenecks into clear executive visual narratives.',
    ],
    visualType: 'ecommerce',
    metrics: [
      { label: 'Architecture', value: 'Multi-Page' },
      { label: 'Dimensions', value: 'Sellers & Geo' },
      { label: 'Focus', value: 'Delivery & CSAT' },
    ],
  },
  {
    id: 'autonomous-braking',
    title: 'Autonomous Braking System',
    shortTitle: 'Autonomous Braking Hardware',
    category: 'robotics',
    categoryLabel: 'Robotics & Embedded',
    stack: ['Arduino Mega', 'ROS', 'ESP32-CAM', 'Radar / IR Sensors'],
    year: 'Embedded Robotics',
    summary:
      'Arduino Mega-based advanced braking architecture combining radar, IR sensors, ROS messaging, and ESP32-CAM vision for real-time obstacle detection.',
    impactPoints: [
      'Fused short-range IR and radar proximity readings on Arduino Mega for rapid collision-threshold evaluation.',
      'Integrated ESP32-CAM visual telemetry and ROS communication nodes for real-time obstacle monitoring.',
      'Engineered automated braking actuation logic designed to minimize reaction latency.',
    ],
    visualType: 'braking-hardware',
    featuredSpan: true,
    metrics: [
      { label: 'Controller', value: 'Arduino Mega' },
      { label: 'Sensors', value: 'Radar + IR + Cam' },
      { label: 'Middleware', value: 'ROS' },
    ],
  },
  {
    id: 'sih-braking-webapp',
    title: 'Smart India Hackathon (SIH) — Autonomous Braking System Web App',
    shortTitle: 'SIH Autonomous Braking UI/UX',
    category: 'robotics',
    categoryLabel: 'UI/UX & IoT Systems',
    stack: ['UI/UX Design', 'IoT Telemetry', 'Embedded Systems', 'Prototyping'],
    year: 'Smart India Hackathon',
    summary:
      'End-to-end intuitive UI/UX interface designed for a Smart India Hackathon embedded IoT vehicle braking system, elevating usability and live safety clarity.',
    impactPoints: [
      'Crafted a high-contrast operator interface translating raw embedded sensor telemetry into immediate safety cues.',
      'Coordinated design-to-engineering handoff across hardware, IoT, and web interface workflows.',
      'Prioritized low-cognitive-load alert hierarchy and responsive control readability for real-time operation.',
    ],
    visualType: 'sih-webapp',
    featuredSpan: true,
    metrics: [
      { label: 'Event', value: 'SIH National' },
      { label: 'Role', value: 'End-to-End UI/UX' },
      { label: 'Domain', value: 'IoT & Safety' },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'srit',
    institution: 'Sri Ramakrishna Institute of Technology',
    degree: 'Bachelor of Engineering in Computer Science Engineering',
    score: 'CGPA: 8.5 / 10.0',
    details: 'Coimbatore · Core focus in Data Analysis, Data Structures, Robotics (ROS), and UI/UX Design.',
  },
  {
    id: 'star-matric',
    institution: 'Star Matric Hr. Sec. School, Karur',
    degree: 'Higher Secondary Certification',
    score: 'HSC II: 87.6%',
    details: 'SSLC (2021–22): 83.2% · HSC I (2022–23): 81.3% · HSC II (2023–24): 87.6%',
  },
];

export const EXPERIENCE_AND_WORKSHOPS: ExperienceItem[] = [
  {
    id: 'technocovai',
    index: '01',
    role: 'Data Analytics Intern',
    organization: 'TechnoCovai Software Pvt. Ltd.',
    location: 'Coimbatore, Tamil Nadu',
    kind: 'Internship',
    highlight: 'Power BI operational analytics & executive stakeholder dashboards',
    details: [
      'Completed an intensive Data Analytics internship focused on data extraction, processing, and interpreting operational datasets in Power BI to drive business insights.',
      'Built data visualizations and interactive dashboards that identified key performance trends and market metrics for stakeholders.',
    ],
  },
  {
    id: 'placemantra',
    index: '02',
    role: 'Data Analytics Intern',
    organization: 'Placemantra',
    location: 'Remote',
    kind: 'Internship',
    highlight: 'Industrial data projects & commendation letter for performance',
    details: [
      'Demonstrated strong analytical and problem-solving skills across industrial data projects during the internship.',
      'Delivered quality work with sincere effort and commendable performance, earning a positive recommendation.',
    ],
  },
  {
    id: 'workshop-powerbi',
    index: '03',
    role: 'Power BI & Business Intelligence Workshop',
    organization: 'DV Analytics',
    location: 'Hands-On Workshop',
    kind: 'Workshop',
    highlight: 'Power Query ETL, DAX functions & real-time KPI design',
    details: [
      'Hands-on intensive session on Power Query ETL pipelines, custom DAX functions, and KPI dashboard architecture.',
      'Built skills in developing optimized, real-time business dashboards across Power BI Desktop and Power BI Service.',
    ],
  },
  {
    id: 'workshop-ros',
    index: '04',
    role: 'ROS Robotics & Automation Workshop',
    organization: 'KKR Karthikesh Robotics',
    location: 'Hands-On Workshop',
    kind: 'Workshop',
    highlight: 'Interactive real-time robotics & automation applications',
    details: [
      'Gained practical hands-on experience in Robot Operating System (ROS) architectures, sensor integration, and real-time automation workflows.',
    ],
  },
  {
    id: 'workshop-genai',
    index: '05',
    role: 'Generative AI Tools Workshop',
    organization: '12-Hour Hands-On Intensive',
    location: 'Workshop',
    kind: 'Workshop',
    highlight: 'AI-driven content creation & workflow automation',
    details: [
      'Completed a 12-hour hands-on session on AI-based content creation and productivity automation using modern generative platforms.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    proficiency: 92,
    items: ['C', 'C++', 'Python'],
    focus: 'Algorithmic foundations, scripting & systems problem solving',
  },
  {
    id: 'data-bi',
    title: 'Data & Business Intelligence',
    proficiency: 95,
    items: ['Power BI', 'Microsoft Excel', 'SQL'],
    focus: 'Power Query ETL, DAX modeling & executive KPI dashboards',
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    proficiency: 88,
    items: ['Data Analysis', 'Data Structures', 'Graph Theory'],
    focus: 'Structured dataset diagnostics & algorithmic reasoning',
  },
  {
    id: 'robotics',
    title: 'Robotics & Embedded Systems',
    proficiency: 86,
    items: ['ROS', 'Arduino Mega', 'ESP32-CAM', 'Radar / IR'],
    focus: 'Sensor fusion, obstacle detection & real-time actuation',
  },
  {
    id: 'design-coord',
    title: 'UI/UX Design & Coordination',
    proficiency: 90,
    items: ['UI/UX Design', 'Team Coordination', 'Prototyping'],
    focus: 'Concept-to-delivery team leadership & intuitive IoT interfaces',
  },
  {
    id: 'spoken',
    title: 'Spoken Languages',
    proficiency: 96,
    items: ['Tamil', 'English', 'Malayalam'],
    focus: 'Multilingual technical presentation & cross-team communication',
  },
];

export const ARSENAL_TOOLS: ArsenalTool[] = [
  { id: 'powerbi', name: 'Power BI', code: 'BI', role: 'Executive Dashboards' },
  { id: 'python', name: 'Python', code: 'Py', role: 'Data & Automation' },
  { id: 'cpp', name: 'C / C++', code: 'C++', role: 'Core & Embedded' },
  { id: 'sql', name: 'SQL', code: 'SQL', role: 'Relational Queries' },
  { id: 'excel', name: 'Excel', code: 'XL', role: 'Analytics & Modeling' },
  { id: 'ros', name: 'ROS', code: 'ROS', role: 'Robotics Middleware' },
  { id: 'arduino', name: 'Arduino', code: 'ARD', role: 'Microcontrollers' },
  { id: 'esp32', name: 'ESP32-CAM', code: 'ESP', role: 'IoT Vision Node' },
  { id: 'uiux', name: 'UI / UX', code: 'UX', role: 'Interface Systems' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'hacknite',
    title: 'Hacknite 2026 Hackathon Participation',
    issuer: "Masters' Union & MLH (Haryana)",
    year: '2026',
    category: 'hackathons',
  },
  {
    id: 'biothon',
    title: 'BIOTHON 2026 National Level Bio-Hackathon',
    issuer: 'Marwadi University & GSBTM (Gujarat)',
    year: '2026',
    category: 'hackathons',
  },
  {
    id: 'adobe-hack',
    title: 'Adobe University Hackathon 2026 Participation',
    issuer: 'Adobe & Unstop',
    year: '2026',
    category: 'hackathons',
  },
  {
    id: 'da-hack',
    title: 'Data Analytics Hackathon 2026 Participation',
    issuer: 'Gradient Learnings',
    year: '2026',
    category: 'hackathons',
  },
  {
    id: 'data-forge',
    title: 'Data Forge 2026 Hackathon Participation',
    issuer: 'Kharagpur Data Analytics Group (KDAG), IIT Kharagpur',
    year: '2026',
    category: 'hackathons',
  },
  {
    id: 'ai-defense',
    title: 'AI Defense Lab Hackathon 2026 Participation',
    issuer: 'Seattle Data, AI & Security Community',
    year: '2026',
    category: 'hackathons',
  },
  {
    id: 'ms-fabric',
    title: 'Microsoft Fabric & Power BI Certification',
    issuer: 'Microsoft Learn',
    category: 'analytics',
  },
  {
    id: 'guvi-ds',
    title: 'Data Science & Analytics Certification',
    issuer: 'GUVI HCL',
    category: 'analytics',
  },
  {
    id: 'infosys-pbi',
    title: 'Projects on Power BI Certification',
    issuer: 'Infosys Springboard',
    category: 'analytics',
  },
  {
    id: 'simplilearn-pbi',
    title: 'Power BI for Beginners Certification',
    issuer: 'Simplilearn',
    category: 'analytics',
  },
  {
    id: 'placemantra-cert',
    title: 'Data Analytics Internship Certification',
    issuer: 'Placemantra',
    category: 'analytics',
  },
  {
    id: 'brand-monk',
    title: 'Data Analytics Webinar Certification',
    issuer: 'Brand Monk Academy',
    category: 'analytics',
  },
  {
    id: 'matlab-stats',
    title: 'Statistics OnRamp Certification',
    issuer: 'MATLAB',
    category: 'analytics',
  },
  {
    id: 'oracle-java',
    title: 'Java Certified Foundations Associate',
    issuer: 'Oracle',
    year: '2026',
    category: 'engineering',
  },
  {
    id: 'infosys-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Infosys Springboard',
    year: '2026',
    category: 'engineering',
  },
  {
    id: 'iitb-prog',
    title: 'Python, C, C++ Programming Certification',
    issuer: 'IIT Bombay',
    category: 'engineering',
  },
  {
    id: 'alibaba-cloud',
    title: 'Apsara Clouder Cloud Computing Certification',
    issuer: 'Alibaba Cloud Academy',
    category: 'engineering',
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to Internet of Things Certification',
    issuer: 'NPTEL',
    category: 'engineering',
  },
  {
    id: 'algouniv-graph',
    title: 'Graph Theory Programming Camp Certification',
    issuer: 'AlgoUniversity',
    category: 'engineering',
  },
  {
    id: 'matlab-opt',
    title: 'Optimization Onramp Certification',
    issuer: 'MATLAB',
    category: 'engineering',
  },
  {
    id: 'matlab-onramp',
    title: 'MATLAB Onramp Certification',
    issuer: 'MATLAB',
    category: 'engineering',
  },
];

export const ACHIEVEMENTS: string[] = [
  'Completed two Data Analytics internships (Placemantra, TechnoCovai Software) delivering Power BI-driven business insights.',
  'Developed an interactive Global Superstore Sales & Profit Performance Dashboard using Power BI to visualize retail trends and customer segments.',
  'Designed end-to-end UI/UX for a Smart India Hackathon (SIH) embedded systems and IoT project.',
  'Completed 21+ technical certifications and national/global hackathons across programming, analytics, cloud, and AI.',
];
