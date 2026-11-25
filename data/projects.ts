export type ProjectStatus = "Completed" | "In Development" | "Exploratory";

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  status: ProjectStatus;
  shortDescription: string;
  longDescription: string;
  techStack: string[];
  plannedStack?: string[];
  features: string[];
  plannedFeatures?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  screenshot?: {
    src: string;
    alt: string;
  };
  availabilityNote?: string;
  accent: "teal" | "purple" | "blue" | "amber";
}

export const projects: ProjectItem[] = [
  {
    id: "github-user-explorer",
    index: "01",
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
    screenshot: {
      src: "/images/github-user-explorer.png",
      alt: "Screenshot of the live GitHub User Explorer web application",
    },
    accent: "teal",
  },
  {
    id: "student-management-system",
    index: "02",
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
    index: "03",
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
    index: "04",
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
