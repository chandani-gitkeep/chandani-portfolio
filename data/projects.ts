export type ProjectStatus = "Completed" | "In Development";

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  subtitle?: string;
  status: ProjectStatus;
  shortDescription: string;
  longDescription: string;
  problemStatement: string;
  implementedSolution: string;
  contribution: string;
  contextNote?: string;
  techStack: string[];
  plannedStack?: string[];
  features: string[];
  plannedFeatures?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  demoLabel?: string;
  screenshot?: {
    src: string;
    alt: string;
  };
  availabilityNote?: string;
  accent: "teal" | "purple" | "blue" | "amber";
}

export const projects: ProjectItem[] = [
  {
    id: "automated-annotation-system",
    index: "01",
    name: "Automated Annotation System",
    category: "Generative AI & Educational Technology",
    subtitle: "AI-Powered Educational Video Generator",
    status: "Completed",
    shortDescription:
      "Transforms static educational question images and audio narration into explainer videos with narration-synchronized handwritten annotations and math rendering.",
    longDescription:
      "An AI-powered educational video generation system that converts static question images and instructor audio narration into dynamic explainer lessons. It analyzes question layout and speech timing to draw synchronized highlights, handwritten strokes, mathematical notation, and diagrams onto an HTML5 Canvas and exports an MP4 lesson video.",
    problemStatement:
      "Recording step-by-step explainer videos manually requires instructors to coordinate screen drawing, highlighting, and timing for every question, slowing down large-scale lesson production.",
    implementedSolution:
      "Built an automated multimodal pipeline combining Whisper speech-to-text timestamps with Google Gemini annotation planning so underlines, circles, handwritten callouts, and rendered math formulas appear cleanly on Canvas in sync with the narration.",
    contribution:
      "Developed the Canvas-based handwriting/annotation renderer, narration timeline synchronization, spatial overlap-avoidance placement, and Gemini annotation schema integration during Innovation Labs.",
    contextNote:
      "Developed as part of Innovation Labs at Physics Wallah Institute of Innovation.",
    techStack: ["React", "TypeScript", "Gemini API", "Whisper", "Canvas API"],
    features: [
      "AI-generated annotation planning driven by question image context",
      "Word-level audio transcription and timestamps via Whisper",
      "Narration-synchronized handwritten highlights, underlines, and diagrams",
      "Mathematical expression rendering and overlap-free placement",
      "Client-side HTML5 Canvas rendering pipeline with MP4 video export",
    ],
    liveDemoUrl:
      "https://drive.google.com/file/d/1TMECUINjq8fIBl4_-dVSP_NBvwjcjS1U/view?usp=sharing",
    demoLabel: "Demo Video",
    screenshot: {
      src: "/images/automated-annotation-system.jpg",
      alt: "Automated Annotation System video frame showing narration-synchronized highlights and annotations over a question",
    },
    availabilityNote:
      "Built at PW Innovation Labs; source repository is internal while the recorded 1080p lesson output is linked via Demo Video.",
    accent: "blue",
  },
  {
    id: "eduresolve-ai",
    index: "02",
    name: "EduResolve AI",
    category: "Artificial Intelligence & RAG",
    subtitle: "Intelligent Student Support & Query Automation Platform",
    status: "Completed",
    shortDescription:
      "AI student support platform combining Gemini-grounded RAG answers, bcrypt role-based portals for Students and Employees, escalation routing, and live analytics.",
    longDescription:
      "A Python and Streamlit support automation system designed for EdTech operations. It authenticates Students and Support Employees with bcrypt-hashed credentials and backend RBAC guards, answers student queries via TF-IDF cosine-similarity retrieval and Google Gemini grounding, escalates low-confidence cases, and logs resolution metrics in SQLite.",
    problemStatement:
      "EdTech support teams face repetitive student inquiries across policies, courses, and schedules while needing strict role separation between student helpdesk users and internal triage staff.",
    implementedSolution:
      "Combined a TF-IDF knowledge-base retriever with Google Gemini grounded generation, automated escalation thresholds, bcrypt authentication, and role-enforced Student and Employee Streamlit views backed by SQLite.",
    contribution:
      "Built the full Python application including TF-IDF retrieval indexing, Gemini response grounding, bcrypt login and backend RBAC guards, SQLite ticket logging, and Plotly analytics visualizations.",
    contextNote:
      "Developed as part of Innovation Labs at Physics Wallah Institute of Innovation.",
    techStack: [
      "Python",
      "Streamlit",
      "Gemini API",
      "SQLite",
      "Pandas",
      "Plotly",
      "TF-IDF",
    ],
    features: [
      "Knowledge-grounded AI responses with citation transparency via TF-IDF + Gemini",
      "bcrypt authentication and backend RBAC separating Student and Support Employee portals",
      "Intelligent fallback escalation routing for complex or low-confidence queries",
      "Real-time SQLite resolution analytics and Plotly charts for support staff",
      "Exportable CSV and formatted text resolution reports",
    ],
    githubUrl: "https://github.com/chandanitech25-tech/EduResolve-AI",
    liveDemoUrl: "https://eduresolve-ai.streamlit.app/",
    screenshot: {
      src: "/images/eduresolve-ai.png",
      alt: "EduResolve AI Streamlit web deployment sign-in and student query automation interface",
    },
    accent: "teal",
  },
  {
    id: "campus-care",
    index: "03",
    name: "CampusCare",
    category: "Application Development",
    subtitle: "Campus Complaint Management System",
    status: "Completed",
    shortDescription:
      "Cross-platform campus issue reporting and SLA tracking platform featuring a 4-step intake wizard, duplicate detection, and Student/Faculty/Admin views.",
    longDescription:
      "An Expo and React Native Web application engineered to streamline campus facility, sanitation, electrical, network, and safety complaint workflows. Users can file categorized complaints with SLA priority timers, switch between Student, Faculty, and Admin views, inspect timeline histories, and review department resolution metrics.",
    problemStatement:
      "Traditional manual complaint logs on college campuses lack standardized priority SLAs, duplicate issue detection, and real-time visibility across students and maintenance departments.",
    implementedSolution:
      "Developed a responsive cross-platform interface using Expo Router, React Native, TypeScript, and AsyncStorage with a guided 4-step ticket wizard across 13 campus categories, SLA countdown badges, similarity duplicate warnings, and role-specific dashboards.",
    contribution:
      "Built the Expo Router screen architecture, 4-step complaint reporting wizard, duplicate-similarity modal, SLA countdown badges, timeline component, and responsive category/status charts.",
    techStack: [
      "React Native",
      "Expo",
      "Expo Router",
      "TypeScript",
      "React",
      "AsyncStorage",
    ],
    features: [
      "4-step guided issue submission wizard covering 13 campus issue categories",
      "SLA priority badges and countdown timers (Critical 4h, High 12h, Medium 24h, Low 72h)",
      "Interactive role switcher across Student, Faculty, and Administrator views",
      "Duplicate complaint similarity detection modal and ticket timeline tracking",
      "Admin analytics, department monitoring, SLA tracking, and feedback review screens",
    ],
    githubUrl: "https://github.com/chandanitech25-tech/campus-care",
    liveDemoUrl: "https://campus-care-three-gamma.vercel.app/",
    screenshot: {
      src: "/images/campus-care.png",
      alt: "CampusCare live web dashboard showing critical SLA alerts, ticket metrics, complaint feed, and category breakdown",
    },
    accent: "blue",
  },
  {
    id: "react-admin-dashboard",
    index: "04",
    name: "React Admin Dashboard",
    category: "Frontend Development & Data Visualization",
    subtitle: "Multi-Page Analytics & Operations Interface",
    status: "Completed",
    shortDescription:
      "Responsive dark-mode operations and e-commerce analytics dashboard featuring 7 routes, KPI summary cards, and interactive Recharts visualizations.",
    longDescription:
      "A clean multi-page React analytics dashboard deployed on Vercel for tracking revenue, user activity, product inventory, orders, and channel attribution. Includes dedicated Overview, Products, Users, Sales, Orders, Analytics, and Settings pages powered by interactive Recharts charts and Tailwind CSS.",
    problemStatement:
      "Store and operations teams need a unified visual interface to monitor sales performance, order pipelines, user churn, and channel growth without sifting through raw tables.",
    implementedSolution:
      "Built a responsive 7-page single-page dashboard combining modular KPI stat cards, interactive Recharts line, pie, bar, and area charts, searchable management tables, and smooth Framer Motion transitions.",
    contribution:
      "Implemented the responsive dashboard shell, multi-route navigation (`Overview`, `Products`, `Users`, `Sales`, `Orders`, `Analytics`, `Settings`), KPI cards, and Recharts data visualizations.",
    techStack: ["React", "Tailwind CSS", "Recharts", "Framer Motion", "Lucide React"],
    features: [
      "7 structured views: Overview, Products, Users, Sales, Orders, Analytics, Settings",
      "Interactive Recharts visualizations (Sales Overview, Category Distribution, Sales by Channel)",
      "KPI cards summarizing revenue, conversion rate, active users, and order counts",
      "Structured management tables for Products, Users, and Order statuses",
      "Responsive dark-mode layout styled with Tailwind CSS",
    ],
    githubUrl: "https://github.com/chandanitech25-tech/react-admin-dashboard",
    liveDemoUrl: "https://react-admin-dashboard-mu-amber.vercel.app/",
    screenshot: {
      src: "/images/react-admin-dashboard.png",
      alt: "React Admin Dashboard live Overview screen displaying KPI cards, Sales Overview line chart, and Category Distribution pie chart",
    },
    availabilityNote:
      "Live Vercel deployment runs the standalone Vite + React + Recharts Admin Dashboard; the linked GitHub repository's main branch currently reflects the subsequent Program Tracker monorepo update.",
    accent: "purple",
  },
  {
    id: "student-attendance-tracker",
    index: "05",
    name: "Student Attendance Tracker",
    category: "Java Application Development",
    subtitle: "Layered Maven, Hibernate & MySQL Architecture",
    status: "In Development",
    shortDescription:
      "Java backend project initialized with Maven, Hibernate ORM 7, MySQL Connector/J, and layered Controller, Service, DAO, and Model packages.",
    longDescription:
      "A Java backend project structured around classic enterprise layering—Controller, Service, DAO interfaces/implementations, domain Models, and database connection utilities—configured via Maven with Hibernate ORM 7.4.9.Final and MySQL Connector/J 9.4.0 for attendance persistence.",
    problemStatement:
      "Paper attendance sheets and ad-hoc spreadsheets make batch-wide attendance queries, student mapping, and percentage summaries slow and inconsistent.",
    implementedSolution:
      "Configured a Maven project (`pom.xml`) integrating Hibernate ORM and MySQL Connector/J, and organized clear architectural packages (`controller`, `dao`, `model`, `util`) alongside starter skeleton classes ready for entity and DAO logic.",
    contribution:
      "Set up the Maven build specification, Hibernate/MySQL dependencies, and multi-layer Java package structure (Controllers, DAO interfaces/impls, Models, DBConnection).",
    techStack: ["Java", "Maven", "Hibernate ORM", "MySQL"],
    plannedStack: ["JPA Entities", "JUnit"],
    features: [
      "Maven configuration with Hibernate ORM 7.4.9.Final and MySQL Connector/J 9.4.0",
      "Clean package separation for Controller, Service, DAO, Model, and DBConnection",
      "Skeleton classes defined for Student, AttendanceRecord, AttendanceStatus, and AttendanceSummary",
    ],
    plannedFeatures: [
      "Complete Hibernate entity mappings and MySQL SessionFactory configuration",
      "DAO query implementations for daily marking and percentage summaries",
      "Unit tests covering DAO and service attendance rules",
    ],
    githubUrl: "https://github.com/chandanitech25-tech/Student_Attendance_Tracker",
    availabilityNote:
      "Active backend learning repository on GitHub; currently contains the Maven/Hibernate/MySQL setup and skeleton classes with no live web deployment.",
    accent: "amber",
  },
  {
    id: "github-user-explorer",
    index: "06",
    name: "GitHub User Explorer",
    category: "Web Development & API Integration",
    subtitle: "GitHub REST API Profile & Repository Search",
    status: "Completed",
    shortDescription:
      "Responsive frontend web app integrating the GitHub REST API via Fetch/Async-Await to search developer profiles, follower metrics, and top repositories.",
    longDescription:
      "A lightweight, responsive web application built with HTML5, CSS3, and ES6 JavaScript that queries the public GitHub REST API to render developer avatars, bios, company and location metadata, follower/repository statistics, top public repos, and Dark/Light theme switching.",
    problemStatement:
      "Checking a developer's bio, follower metrics, location, and top repositories quickly during reviews or networking involves multiple manual page transitions on GitHub.",
    implementedSolution:
      "Built an asynchronous Fetch API client in vanilla JavaScript with dynamic DOM updates, error states for invalid usernames, responsive CSS layout, and a Dark/Light theme toggle hosted via GitHub Pages.",
    contribution:
      "Designed and implemented the complete HTML/CSS/JavaScript frontend, Dark/Light theme toggle, asynchronous GitHub REST API requests, and GitHub Pages deployment.",
    techStack: ["HTML5", "CSS3", "JavaScript", "GitHub REST API"],
    features: [
      "Real-time GitHub username lookup powered by the GitHub REST API",
      "Profile avatar, bio, organization, location, and follower/following counts",
      "Top public repositories listing with direct external repository links",
      "Built-in Dark / Light mode toggle and mobile-responsive layout",
    ],
    githubUrl: "https://github.com/chandanitech25-tech/GitHub-User-Explorer",
    liveDemoUrl: "https://chandanitech25-tech.github.io/GitHub-User-Explorer/",
    screenshot: {
      src: "/images/github-user-explorer.png",
      alt: "GitHub User Explorer live deployment showing developer profile card and public repositories",
    },
    accent: "teal",
  },
  {
    id: "ecommerce-app",
    index: "07",
    name: "E-commerce Application",
    category: "Modern Web Development",
    subtitle: "Next.js, React & Tailwind CSS Storefront Foundation",
    status: "In Development",
    shortDescription:
      "Modern frontend codebase initialized with Next.js 16, React 19, TypeScript, and Tailwind CSS v4 as a clean foundation for a responsive storefront.",
    longDescription:
      "A Next.js App Router repository configured with React 19, TypeScript 5, ESLint, and Tailwind CSS v4. Currently houses the verified starter application shell while product catalog, filtering, and cart modules are queued for incremental development.",
    problemStatement:
      "Building a modern scalable storefront requires a strongly typed React App Router baseline with optimized fonts, linting, and utility-first responsive styling in place from the start.",
    implementedSolution:
      "Set up the Next.js 16.4 App Router project with RootLayout, Geist typography, TypeScript configuration, ESLint rules, and Tailwind CSS v4 pipeline.",
    contribution:
      "Initialized and configured the Next.js 16, React 19, TypeScript, and Tailwind CSS v4 repository baseline to support upcoming storefront modules.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    plannedStack: ["Product Catalog", "Cart State"],
    features: [
      "Next.js 16.4 App Router setup with RootLayout and Geist fonts",
      "TypeScript 5, React 19.3, and ESLint configuration for scalable UI modules",
      "Tailwind CSS v4 styling setup ready for responsive storefront layouts",
    ],
    plannedFeatures: [
      "Responsive product catalog grid and category filters",
      "Product detail routes and interactive shopping cart state",
    ],
    githubUrl: "https://github.com/chandanitech25-tech/ecommerce-app",
    availabilityNote:
      "Currently in early repository scaffold stage (`create-next-app` baseline); no public live deployment URL is published in the repository yet.",
    accent: "purple",
  },
];
