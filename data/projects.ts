export type ProjectStatus = "Completed" | "In Development" | "Exploratory";

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle?: string;
  status: ProjectStatus;
  shortDescription: string;
  longDescription: string;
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
    subtitle: "AI-Powered Educational Video Generator",
    status: "Completed",
    shortDescription:
      "An intelligent system that transforms static educational question images and audio narration into dynamic educational videos with synchronized handwritten annotations, highlights, mathematical expressions, and diagrams.",
    longDescription:
      "Built with React, TypeScript, Gemini API, Whisper, and the HTML5 Canvas API, this system transcribes spoken narration, plans pedagogical visual cues with AI, renders natural handwriting animations and mathematical expressions on canvas synchronized to the narration timeline, and exports finished MP4 educational videos.",
    contextNote:
      "Developed as part of the Physics Wallah AI Internship screening assignment.",
    techStack: ["React", "TypeScript", "Gemini API", "Whisper", "Canvas API"],
    features: [
      "AI-generated annotation planning",
      "Audio transcription using Whisper",
      "Narration-synchronized annotations",
      "Natural handwriting animation",
      "Mathematical expression rendering",
      "Intelligent annotation placement",
      "MP4 video export",
    ],
    liveDemoUrl:
      "https://drive.google.com/file/d/1TMECUINjq8fIBl4_-dVSP_NBvwjcjS1U/view?usp=sharing",
    demoLabel: "Demo Video",
    screenshot: {
      src: "/images/automated-annotation-system.jpg",
      alt: "Frame from Automated Annotation System generated video showing synchronized handwritten math formulas and highlights",
    },
    accent: "blue",
  },
  {
    id: "eduresolve-ai",
    index: "02",
    name: "EduResolve AI",
    subtitle: "AI-Powered Student Support Automation System",
    status: "Completed",
    shortDescription:
      "An intelligent student support platform designed to automate repetitive educational queries while escalating complex issues to human support teams.",
    longDescription:
      "A Python and Streamlit platform featuring separate Student and Support Employee workspaces backed by SQLite, TF-IDF and Cosine Similarity knowledge retrieval, Google Gemini API grounded responses, automatic ticket escalation, interactive Plotly analytics, and CSV report export.",
    techStack: [
      "Python",
      "Streamlit",
      "Google Gemini API",
      "TF-IDF",
      "Cosine Similarity",
      "SQLite",
      "Pandas",
      "Plotly",
    ],
    features: [
      "AI-powered student query resolution",
      "RAG-based knowledge retrieval",
      "Automatic support ticket generation",
      "Ticket management and status tracking",
      "Student and support employee perspectives",
      "Interactive analytics dashboard",
      "CSV report export",
    ],
    githubUrl: "https://github.com/chandanitech25-tech/EduResolve-AI",
    liveDemoUrl: "https://eduresolve-ai.streamlit.app/",
    demoLabel: "Live Demo",
    screenshot: {
      src: "/images/eduresolve-ai.png",
      alt: "Live screenshot of EduResolve AI Streamlit student and support employee workspace",
    },
    accent: "blue",
  },
  {
    id: "github-user-explorer",
    index: "03",
    name: "GitHub User Explorer",
    status: "Completed",
    shortDescription:
      "A responsive web application that allows users to search GitHub profiles and explore publicly available developer information.",
    longDescription:
      "Built with vanilla HTML, CSS, and JavaScript using the GitHub REST API, GitHub User Explorer lets visitors search any GitHub username, inspect profile metadata, browse top recently updated repositories, and switch between dark and light themes.",
    techStack: ["HTML5", "CSS3", "JavaScript", "GitHub REST API"],
    features: [
      "Search any GitHub username with keyboard Enter support",
      "Display avatar, name, @username, bio, company, location, and blog link",
      "Show followers, following, and public repository counts",
      "List top public repositories with stars, forks, and primary language",
      "Dark and light mode toggle",
      "Responsive layout and graceful 404 / network error handling",
    ],
    githubUrl: "https://github.com/chandanitech25-tech/GitHub-User-Explorer",
    liveDemoUrl: "https://chandanitech25-tech.github.io/GitHub-User-Explorer/",
    demoLabel: "Live Demo",
    screenshot: {
      src: "/images/github-user-explorer.png",
      alt: "Screenshot of the live GitHub User Explorer web application",
    },
    accent: "teal",
  },
  {
    id: "student-management-system",
    index: "04",
    name: "Student Management System",
    status: "Completed",
    shortDescription:
      "A database-driven web application designed to manage students, departments, courses, and enrollments.",
    longDescription:
      "A full-stack Java and Spring Boot application backed by Hibernate ORM and MySQL, using Thymeleaf templates for server-rendered views and Maven for dependency management. Built to enforce clean relational integrity across academic entities.",
    techStack: ["Java", "Spring Boot", "Hibernate", "MySQL", "Thymeleaf", "Maven"],
    features: [
      "Student CRUD operations (Create, Read, Update, Delete)",
      "Department management",
      "Course management",
      "Student enrollment workflow",
      "Duplicate enrollment prevention",
      "Server-side data validation and MySQL database integration",
    ],
    availabilityNote: "Source repository and live deployment links are kept private/editable until published.",
    accent: "purple",
  },
  {
    id: "portfoliocraft",
    index: "05",
    name: "PortfolioCraft",
    status: "Exploratory",
    shortDescription:
      "A project focused on developer portfolio presentation and digital personal branding.",
    longDescription:
      "An ongoing exploration into clean developer storytelling, layout hierarchy, responsive personal branding, and interactive project presentation.",
    techStack: ["Web Design", "Personal Branding", "Responsive UI"],
    features: [
      "Structured presentation of technical skills, projects, and student journey",
      "Responsive layout exploration across mobile, tablet, and desktop",
      "Authentic personal branding without inflated metrics",
    ],
    availabilityNote: "Detailed technical breakdown and repository link remain editable as the project evolves.",
    accent: "blue",
  },
  {
    id: "smart-expense-tracker",
    index: "06",
    name: "Smart Expense Tracker",
    status: "In Development",
    shortDescription:
      "A personal finance dashboard designed to track income, expenses, and balance.",
    longDescription:
      "Currently under active development using HTML, CSS, and JavaScript to structure transaction entries and balance summaries, with client-side persistence and interactive charts planned next.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    plannedStack: ["LocalStorage (Planned)", "Chart.js (Planned)"],
    features: [
      "Core interface structure for recording income and expenses (In progress)",
      "Balance summary layout for personal finance tracking (In progress)",
    ],
    plannedFeatures: [
      "Browser LocalStorage persistence across sessions",
      "Visual income vs. expense breakdowns powered by Chart.js",
    ],
    availabilityNote: "Currently in development — repository link will be published once core milestones are complete.",
    accent: "amber",
  },
];
