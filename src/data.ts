import { PHOTO_SRC } from "./media";

/* ------------------------------------------------------------------
   Everything personal lives in this file — edit here to update the site.
   ------------------------------------------------------------------ */

const LIVE = "https://my-portfolio1-seven-opal.vercel.app";

export const PROFILE = {
  name: "Shubham Gayakwad",
  firstName: "Shubham",
  initials: "SG",
  headline: "B.Tech CSE · Cybersecurity",
  status: "Available for opportunities",
  location: "Pune, India",
  timeZone: "Asia/Kolkata",
  photo: PHOTO_SRC, // built-in photo; drop a newer one at public/photo.jpg and it is used instead
  email: "shubhamgayakwad2807@gmail.com",
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY ?? "", // paste your free key from https://web3forms.com for direct inbox delivery
  phone: "+91 87808 41063",
  phoneHref: "tel:+918780841063",
  linkedin: "https://www.linkedin.com/in/shubh-gayakwad2/",
  github: "https://github.com/Shubh072",
  githubHandle: "Shubh072",
  resume: `${LIVE}/Shubham_Gayakwad_Resume%20(1).pdf`,
  intro:
    "Software development enthusiast and B.Tech student specialising in Cybersecurity and Programming. Skilled in Python, Java, C++ and Linux administration, I build solutions for real-world challenges and work well in teams.",
};

/* words on the flip calendar in the hero: "I am a …" — one per domain door */
export const ROLES = [
  "Software Engineer",
  "Web Developer",
  "Python Developer",
  "Cybersecurity",
  "Data Scientist",
];

/* a door on the wall: a domain you work in, or a project you shipped */
export type DoorItem = {
  title: string;
  plate: string; // the brass plate on the door
  tagline: string;
  intro: string; // shown behind the door
  points: string[]; // list shown behind the door / beside the door on hover
  stack?: string[]; // chips shown behind the door
  github?: string; // projects only
  live?: string; // projects only
  colour: string;
  colourDark: string;
  accent: string;
};

/* the first wall: "Magic happens behind the doors" — one door per domain */
export const DOMAINS: DoorItem[] = [
  {
    title: "Software Engineer",
    plate: "Software Engineer",
    tagline: "Design, build, ship",
    intro:
      "I design, build and maintain software that solves real problems — clean code, clear structure and habits that keep systems working after launch.",
    points: [
      "Problem solving with data structures & algorithms",
      "Python, Java, C++ and C",
      "Backend APIs and database design",
      "Version control and code review with Git",
      "Collaborating in a team, end to end",
    ],
    stack: ["Python", "Java", "C++", "C", "Git", "DSA"],
    colour: "#22304a",
    colourDark: "#1c2840",
    accent: "#9fb6d8",
  },
  {
    title: "Web Developer",
    plate: "Web Developer",
    tagline: "Responsive sites & web apps",
    intro:
      "From hand-coded pages to full-stack apps: semantic HTML, modern CSS and JavaScript that feels fast on any screen, backed by Node.js when it needs to.",
    points: [
      "Semantic HTML & modern CSS",
      "JavaScript and Bootstrap layouts",
      "Responsive, mobile-first design",
      "Node.js backends",
      "Storefront-style frontends, e.g. the Amazon clone",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node.js"],
    colour: "#4a3540",
    colourDark: "#3f2d37",
    accent: "#cba8ba",
  },
  {
    title: "Python Developer",
    plate: "Python Developer",
    tagline: "Backends, scripts & AI",
    intro:
      "My main language. I build APIs, automate workflows and wire AI features into real products — like the finance app from my Infosys internship.",
    points: [
      "FastAPI backends & REST APIs",
      "PostgreSQL and database operations",
      "OCR & document processing",
      "AI-driven features with Gemini",
      "Automation and scripting",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Gemini AI", "OCR"],
    colour: "#7a8670",
    colourDark: "#66705d",
    accent: "#c9d3bc",
  },
  {
    title: "Cybersecurity",
    plate: "Cybersecurity",
    tagline: "Protecting systems & data",
    intro:
      "My specialisation: network security, threat detection and IAM — trained hands-on with Palo Alto NGFW through the EduSkills | AICTE | Palo Alto Networks programme.",
    points: [
      "Network security & firewalls",
      "Palo Alto NGFW & zero-trust principles",
      "Threat detection & incident response",
      "SOC tools & security monitoring",
      "IAM: access control, authentication & authorisation",
    ],
    stack: ["Palo Alto NGFW", "Wireshark", "Nmap", "SOC tools", "IAM"],
    colour: "#a4552c",
    colourDark: "#8c4826",
    accent: "#e7b28f",
  },
  {
    title: "Data Scientist",
    plate: "Data Scientist",
    tagline: "From data to decisions",
    intro:
      "Preprocessing, statistics, machine learning and visualisation — turning messy real-world datasets into insights people can act on, from the Altair internship.",
    points: [
      "Data cleaning & preprocessing",
      "Statistical analysis",
      "Machine learning model development",
      "Visualisation & reporting",
      "Real-world dataset projects",
    ],
    stack: ["Python", "pandas", "scikit-learn", "Matplotlib", "SQL"],
    colour: "#262523",
    colourDark: "#201f1d",
    accent: "#c4b0b0",
  },
];

/* projects shown in the interactive Project Lab */
export type ProjectCategory = "AI & Data" | "Full Stack" | "Web";

export type Project = DoorItem & {
  github: string;
  live?: string;
  category: ProjectCategory;
  flow: [string, string, string, string];
};

export const PROJECTS: Project[] = [
  {
    title: "Finsight",
    plate: "Finsight",
    tagline: "Finance manager · Infosys internship",
    intro:
      "A comprehensive finance management application built during my Infosys Springboard Python Full Stack Developer internship, with AI-powered features that help people analyse and manage their money.",
    points: [
      "Expense, budget & goal tracking",
      "Reports & smart notifications",
      "Portfolio & profile modules",
      "AI-powered financial insights",
      "Backend APIs & database operations",
    ],
    stack: ["Python", "Full stack", "REST APIs", "Database", "AI features"],
    github: "https://github.com/Shubh072/finsight-finance-project",
    live: "https://finsight-finance-project.vercel.app",
    category: "Full Stack",
    flow: ["Transactions", "Finance modules", "Data & reports", "AI insights"],
    colour: "#22304a",
    colourDark: "#1c2840",
    accent: "#9fb6d8",
  },
  {
    title: "Smart City Resources",
    plate: "Smart City",
    tagline: "Urban resource platform · SIC Hackathon",
    intro:
      "A smart city resource management solution built at the SIC Hackathon to make essential urban resources easier to reach and manage, using data-driven ideas that help citizens and authorities monitor, access and manage city resources efficiently.",
    points: [
      "Built during the SIC Hackathon",
      "Easier access to essential city resources",
      "Monitoring for citizens & authorities",
      "Data-driven resource management",
    ],
    stack: ["Hackathon build", "Data-driven", "Smart city"],
    github: "https://github.com/Shubh072/SmartCity",
    category: "Full Stack",
    flow: ["City resources", "Monitoring", "Access layer", "Resource insights"],
    colour: "#4a3540",
    colourDark: "#3f2d37",
    accent: "#cba8ba",
  },
  {
    title: "Amazon Frontend Clone",
    plate: "Amazon Clone",
    tagline: "Responsive e-commerce frontend",
    intro:
      "A responsive Amazon-inspired e-commerce frontend built with HTML and CSS. It recreates the core shopping interface (navigation, search, product sections and category layouts) for a familiar online shopping experience.",
    points: [
      "Navigation bar & search interface",
      "Product sections & category layouts",
      "Fully responsive design",
      "Hand-written HTML & CSS",
    ],
    stack: ["HTML", "CSS", "Responsive design"],
    github: "https://github.com/Shubh072/Amazon-clone",
    category: "Web",
    flow: ["Product catalog", "Search & browse", "Category UI", "Shopping journey"],
    colour: "#7a8670",
    colourDark: "#66705d",
    accent: "#c9d3bc",
  },
  {
    title: "Blood Report Analysis Using AI",
    plate: "Blood Report AI",
    tagline: "AI + OCR healthcare tool",
    intro:
      "An AI-powered healthcare application that uses OCR to extract data from blood report images, then analyses the readings to flag abnormal values and potential health conditions, cutting down manual errors for patients and professionals.",
    points: [
      "OCR extraction from report images",
      "Flags abnormal values automatically",
      "Highlights potential health conditions",
      "Simple upload & review flow",
      "Fewer manual errors",
    ],
    stack: ["AI", "OCR", "Healthcare", "Python"],
    github: "https://github.com/Shubh072/Crimson1",
    category: "AI & Data",
    flow: ["Report image", "OCR extraction", "Value analysis", "Health flags"],
    colour: "#a4552c",
    colourDark: "#8c4826",
    accent: "#e7b28f",
  },
  {
    title: "Revenue Recovery AI",
    plate: "Recovery AI",
    tagline: "AI-powered B2B revenue recovery",
    intro:
      "An AI-powered B2B revenue recovery system that detects failed payments and overdue invoices, works out the likely cause with AI, prioritises recovery cases and picks policy-controlled recovery actions, with audit trails, escalation rules and revenue attribution.",
    points: [
      "Detects failed payments & overdue invoices",
      "AI root-cause analysis with Gemini",
      "Prioritised, policy-controlled actions",
      "Automated email workflows",
      "Audit trails, escalation & attribution",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Gemini AI", "Razorpay APIs"],
    github: "https://github.com/Shubh072/recovery.ai",
    category: "AI & Data",
    flow: ["Payment events", "Failure detection", "AI diagnosis", "Recovery actions"],
    colour: "#262523",
    colourDark: "#201f1d",
    accent: "#c4b0b0",
  },
];

export type Chapter = {
  mark: string; // a year, or a short word when there is no date
  when: string;
  title: string;
  org: string;
  bullets: string[];
  now?: boolean;
};

/* experience + education, newest first */
export const CHAPTERS: Chapter[] = [
  {
    mark: "2026",
    when: "Oct 2026 — Present",
    title: "Operations & Maintenance Intern",
    org: "ONGC (Oil and Natural Gas Corporation)",
    bullets: [
      "Contributed to the redesign of the ONGC Intranet Portal by working on the interface, accessibility, and user experience.",
      "Participated in the rebuild of the ONGC Infocom Website by working on its organization, content, and interface.",
      "Supported the creation of papers and research reports involving data collection and documentation activities.",
      "Supported the Operations & Maintenance team across IT documentation and website feature development.",
      "Worked with the team to analyze and document improvements needed across the digital space.",
    ],
    now: true,
  },
  {
    mark: "2026",
    when: "Jul 2026 — Sep 2026",
    title: "Python Developer Intern",
    org: "Infosys Springboard",
    bullets: [
      "Built a finance management application with Expense, Budget, Goals, Reports, Notifications, Portfolio and Profile modules.",
      "Developed backend functionality, integrated APIs and database operations, and contributed to AI-driven features with the development team.",
    ],
  },
  {
    mark: "2025",
    when: "Apr 2025 — Jun 2025",
    title: "Cybersecurity Intern",
    org: "EduSkills · AICTE · Palo Alto Networks",
    bullets: [
      "Hands-on network security, firewalls, threat detection, incident response and SOC tools, in collaboration with Palo Alto Networks.",
      "Practical labs and real-time simulations on Palo Alto NGFW technologies, building a strong foundation in security principles.",
    ],
  },
  {
    mark: "2024",
    when: "Oct 2024 — Dec 2024",
    title: "Data Science Master Intern",
    org: "EduSkills · AICTE · Altair",
    bullets: [
      "A 10-week virtual internship covering data preprocessing, statistical analysis, machine learning model development and visualisation.",
      "Worked on real-world datasets to solve analytical problems and generate actionable insights.",
    ],
  },
  {
    mark: "TCS",
    when: "Virtual job simulation",
    title: "Cybersecurity IAM Developer",
    org: "Tata Consultancy Services (TCS)",
    bullets: [
      "Helped the cybersecurity consulting team develop Identity and Access Management (IAM) solutions to strengthen digital defences.",
      "Practised access control, authentication and authorisation, in line with industry best practice and compliance standards.",
    ],
  },
  {
    mark: "IEEE",
    when: "Student leadership · PCU",
    title: "Event Lead",
    org: "IEEE Student Chapter Innovare, Pimpri Chinchwad University",
    bullets: [
      "Core member of the Cultural and Japanese Committees, leading a team of 40+ students.",
      "Planned and ran technical workshops, cultural programmes and cross-cultural initiatives with faculty advisors.",
    ],
  },
  {
    mark: "2023",
    when: "2023 — 2027 (expected)",
    title: "B.Tech, Computer Science & Engineering",
    org: "Cybersecurity specialisation · PCET's Pimpri Chinchwad University, Pune",
    bullets: [
      "In-depth coursework in Computer Networking, Data Structures & Algorithms, IoT and Advanced Programming.",
      "Learning to design, implement and analyse cybersecurity solutions, with internships and real projects already under way.",
    ],
    now: true,
  },
];

export const SKILL_GROUPS = [
  { title: "Programming languages", items: ["Python", "Java", "C++", "C", "JavaScript"] },
  { title: "Web development", items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node.js"] },
  {
    title: "Security & systems",
    items: ["Linux administration", "Network security", "Palo Alto NGFW", "Threat detection", "IAM", "MySQL / DBMS"],
  },
  { title: "Frameworks & data", items: ["FastAPI", "PostgreSQL", "Gemini AI", "OCR", "Data preprocessing", "Machine learning"] },
  { title: "Tools & software", items: ["VS Code", "IntelliJ IDEA", "Excel", "VMware", "VirtualBox", "Google Colab"] },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  badge: string;
  summary: string;
  skills: string[];
  meta?: string[];
  url: string;
};

export const CERTIFICATES: Certificate[] = [
  {
    title: "Agile with Atlassian Jira",
    issuer: "Atlassian University",
    date: "September 2025",
    badge: "Verified",
    summary:
      "Agile project management in practice with Jira: Scrum and Kanban, backlog creation, sprint planning, issue tracking and reporting, plus managing workflows and collaborating to deliver projects efficiently.",
    skills: ["Scrum & Kanban", "Sprint planning", "Issue tracking", "Jira workflows"],
    url: `${LIVE}/certificates/agile-atlassian-jira.pdf`,
  },
  {
    title: "Network Security Fundamentals",
    issuer: "Palo Alto Networks Academy & EduSkills",
    date: "June 9, 2025",
    badge: "Verified",
    summary:
      "Validates zero-trust network principles, Next-Generation Firewall (NGFW) packet filtering and endpoint defence, along with secure network design, threat identification and mitigation that keep systems confidential, intact and available.",
    skills: ["Network defence", "Palo Alto NGFW", "Zero trust", "Risk mitigation"],
    url: `${LIVE}/certificates/PAC.pdf`,
  },
  {
    title: "Java Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    date: "April 10, 2025",
    badge: "Distinction",
    summary:
      "Java training organised at Pimpri Chinchwad University by Dr. Sachin Jadhav with course material from the Spoken Tutorial Project, IIT Bombay. Passed the online exam conducted remotely by IIT Bombay and invigilated by Dr. Vijay Patil.",
    skills: ["Core Java", "OOP concepts", "Multithreading", "Problem solving"],
    meta: ["87.50% score", "4 credits"],
    url: `${LIVE}/certificates/java.pdf`,
  },
];

export const STATS = [
  { value: "04", label: "Internships" },
  { value: "05", label: "Projects shipped" },
  { value: "40+", label: "Students led" },
  { value: "03", label: "Certifications" },
];

export const COURSEWORK = ["Computer Networking", "Data Structures & Algorithms", "Internet of Things", "Advanced Programming"];
