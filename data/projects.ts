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
  features: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  watchDemoUrl?: string;
  linkedinPostUrl?: string;
  screenshot?: {
    src: string;
    alt: string;
  };
  additionalScreenshots?: {
    src: string;
    alt: string;
  }[];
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
      "An AI-powered educational video generation application deployed on Cloudflare Workers (Annotation Planner) that converts static question images and instructor audio narration into dynamic explainer lessons. It analyzes question layout and speech timing to plan and render synchronized highlights, handwritten strokes, mathematical notation, and diagrams onto an HTML5 Canvas with MP4 export.",
    problemStatement:
      "Recording step-by-step explainer videos manually requires instructors to coordinate screen drawing, highlighting, and timing for every question, slowing down large-scale lesson production.",
    implementedSolution:
      "Built and deployed an automated multimodal pipeline combining Whisper speech-to-text timestamps with Google Gemini annotation planning so underlines, circles, handwritten callouts, and rendered math formulas appear cleanly on Canvas in sync with narration.",
    contribution:
      "Developed the Canvas-based handwriting/annotation renderer, narration timeline synchronization, JSON plan loader, spatial overlap-avoidance placement, and Cloudflare Workers deployment during Innovation Labs.",
    contextNote:
      "Developed as part of Innovation Labs at Physics Wallah Institute of Innovation.",
    techStack: ["React", "TypeScript", "Gemini API", "Whisper", "Canvas API"],
    features: [
      "Upload question image and lesson audio or reload reusable annotation-plan JSON",
      "AI-generated annotation planning driven by question image context",
      "Word-level audio transcription and timestamps via Whisper",
      "Narration-synchronized handwritten highlights, math notation, and overlap-free placement",
      "Client-side HTML5 Canvas rendering pipeline with MP4 video export",
    ],
    liveDemoUrl: "https://boardscribe-ai.chandani-tech25.workers.dev/",
    watchDemoUrl:
      "https://drive.google.com/file/d/1TMECUINjq8fIBl4_-dVSP_NBvwjcjS1U/view?usp=sharing",
    screenshot: {
      src: "/images/automated-annotation-system-live.png",
      alt: "Automated Annotation System deployed Annotation Planner live interface on Cloudflare Workers",
    },
    additionalScreenshots: [
      {
        src: "/images/automated-annotation-system.jpg",
        alt: "Rendered lesson video frame showing narration-synchronized highlights and annotations over a math question",
      },
    ],
    availabilityNote:
      "Live web app deployed on Cloudflare Workers alongside the recorded 1080p annotated lesson walkthrough; source repository is private.",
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
    githubUrl: "https://github.com/chandani-gitkeep/EduResolve-AI",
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
    githubUrl: "https://github.com/chandani-gitkeep/campus-care",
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
    githubUrl: "https://github.com/chandani-gitkeep/react-admin-dashboard",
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
    id: "github-user-explorer",
    index: "05",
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
    githubUrl: "https://github.com/chandani-gitkeep/GitHub-User-Explorer",
    liveDemoUrl: "https://chandani-gitkeep.github.io/GitHub-User-Explorer/",
    screenshot: {
      src: "/images/github-user-explorer.png",
      alt: "GitHub User Explorer live deployment showing developer profile card and public repositories",
    },
    accent: "teal",
  },
  {
    id: "protopool",
    index: "06",
    name: "ProtoPool",
    category: "Full-Stack Platform & Engineering Tools",
    subtitle: "Robotics & Innovation Resource Sharing Platform",
    status: "Completed",
    shortDescription:
      "Peer-to-peer and institutional robotics hardware sharing platform featuring rental bookings, FIFO waitlists, QR custody handover, 0-1 Knapsack DP budget optimization, and hardware compatibility checks.",
    longDescription:
      "A full-stack robotics and innovation resource sharing platform built with Java 25, Spring Boot 3.5, MySQL, and a vanilla HTML/CSS/JavaScript frontend, paired with a Python Pandas/NumPy demand-forecasting module. Enables students, equipment owners, and robotics clubs to list, discover, reserve, and track lab hardware with JWT/RBAC security, QR pickup/return verification, Smart Project Builder BOMs, and algorithmic budget optimization.",
    problemStatement:
      "Engineering students and college labs frequently purchase expensive sensors, microcontrollers, and prototyping instruments for single projects while idle lab equipment lacks structured reservations, compatibility checks, and custody tracking.",
    implementedSolution:
      "Built a modular Spring Boot monolith backed by a 20-table MySQL schema with HttpOnly JWT + CSRF security, reservation locking, QR custody handovers, a Multiple-Choice 0-1 Knapsack DP vs Greedy budget optimizer, COA hardware compatibility analyzer, and Python Pandas/NumPy rental analytics.",
    contribution:
      "Designed and implemented the Java/Spring Boot backend, 20-table MySQL schema and migrations, Spring Security JWT/RBAC authentication, multi-role frontend workspace, Smart Project Builder, Knapsack DP/Greedy optimizer, COA compatibility engine, Python analytics service, and automated test suite.",
    contextNote:
      "Developed for PromptWars × Innovation Carnival – FLUX (Hack2skill) at Physics Wallah Institute of Innovation.",
    techStack: [
      "Java 25",
      "Spring Boot",
      "Spring Security",
      "Hibernate / JPA",
      "MySQL",
      "HTML / CSS / JS",
      "Python / Pandas / NumPy",
    ],
    features: [
      "Equipment marketplace with multi-filter search, wishlist, and live IST availability quotes",
      "Rental booking lifecycle with FIFO waitlist promotion, QR pickup/return custody, and maintenance logs",
      "Smart Project Builder with templates, custom BOMs, and rent-vs-buy cost comparisons",
      "Multiple-Choice 0-1 Knapsack DP vs Greedy budget optimizer and COA hardware compatibility checker",
      "Role-based Student, Equipment Owner, Club Admin, and Platform Admin workspaces with analytics",
    ],
    githubUrl: "https://github.com/chandani-gitkeep/ProtoPool",
    linkedinPostUrl:
      "https://www.linkedin.com/posts/chandani-chaurasiya-71a2b5397_protopool-pwioi-pwinstituteofinnovation-activity-7534902594658357248-tLRw",
    screenshot: {
      src: "/images/protopool-home.png",
      alt: "ProtoPool robotics equipment marketplace homepage with search and hardware sharing overview",
    },
    additionalScreenshots: [
      {
        src: "/images/protopool-dashboard.png",
        alt: "ProtoPool student workspace dashboard displaying catalog, Smart Project Builder, Budget Optimizer, and bookings navigation",
      },
      {
        src: "/images/protopool-engineering.png",
        alt: "ProtoPool Smart Project Builder, Budget Optimizer, and COA Compatibility Checker section",
      },
    ],
    availabilityNote:
      "GitHub source repository, UI screenshots, and LinkedIn showcase post are available. Public cloud demo is currently offline pending external managed MySQL and production environment variable setup.",
    accent: "teal",
  },
];
