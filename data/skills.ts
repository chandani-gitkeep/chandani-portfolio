export type SkillStatus = "Used in Projects" | "Learning" | "CS Core";

export interface SkillItem {
  name: string;
  role: string;
  status: SkillStatus;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  layerCode: string;
  slabLabel: string;
  title: string;
  summary: string;
  keycaps: string[];
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    layerCode: "L0",
    slabLabel: "L0 / LANGUAGES",
    title: "Programming Languages",
    summary:
      "Core languages used across backend engineering, AI applications, cross-platform UIs, and algorithmic practice.",
    keycaps: ["Java", "Python", "C++", "JavaScript", "TypeScript"],
    skills: [
      { name: "Java", role: "USED IN PROJECTS · BACKEND", status: "Used in Projects", iconKey: "java" },
      { name: "Python", role: "USED IN PROJECTS · AI & DATA", status: "Used in Projects", iconKey: "python" },
      { name: "C++", role: "CS CORE · ALGORITHMS", status: "CS Core", iconKey: "cpp" },
      { name: "JavaScript", role: "USED IN PROJECTS · WEB", status: "Used in Projects", iconKey: "javascript" },
      { name: "TypeScript", role: "USED IN PROJECTS · WEB & MOBILE", status: "Used in Projects", iconKey: "typescript" },
    ],
  },
  {
    id: "frontend",
    layerCode: "L1",
    slabLabel: "L1 / FRONTEND & UI",
    title: "Frontend, Mobile & Visualization",
    summary:
      "Building responsive web and cross-platform Expo apps, Canvas workflows, and interactive Recharts dashboards.",
    keycaps: ["React.js", "Expo / RN", "Tailwind CSS", "Recharts", "Canvas API", "Next.js"],
    skills: [
      { name: "HTML5", role: "USED IN PROJECTS", status: "Used in Projects", iconKey: "html5" },
      { name: "CSS3", role: "USED IN PROJECTS", status: "Used in Projects", iconKey: "css3" },
      { name: "React.js", role: "USED IN PROJECTS · UI", status: "Used in Projects", iconKey: "react" },
      { name: "React Native & Expo", role: "USED IN PROJECTS · CAMPUSCARE", status: "Used in Projects", iconKey: "expo" },
      { name: "Tailwind CSS", role: "USED IN PROJECTS · STYLING", status: "Used in Projects", iconKey: "tailwind" },
      { name: "Recharts & Framer Motion", role: "USED IN PROJECTS · DASHBOARD", status: "Used in Projects", iconKey: "recharts" },
      { name: "Canvas API", role: "USED IN PROJECTS · GRAPHICS", status: "Used in Projects", iconKey: "canvas" },
      { name: "Next.js", role: "CURRENTLY LEARNING · PORTFOLIO", status: "Learning", iconKey: "nextjs" },
    ],
  },
  {
    id: "backend",
    layerCode: "L2",
    slabLabel: "L2 / BACKEND & AI",
    title: "Backend & AI Integration",
    summary:
      "Java backend architecture alongside Google Gemini API, Whisper transcription, and REST API integrations.",
    keycaps: ["Spring Boot", "Hibernate", "Maven", "Gemini API", "Whisper", "REST APIs"],
    skills: [
      { name: "Java", role: "CORE SERVER LANGUAGE", status: "Used in Projects", iconKey: "java" },
      { name: "Spring Boot", role: "LEARNING · BACKEND FRAMEWORK", status: "Learning", iconKey: "springboot" },
      { name: "Hibernate ORM", role: "USED IN PROJECTS · ORM", status: "Used in Projects", iconKey: "hibernate" },
      { name: "Servlets & Thymeleaf", role: "COURSEWORK · SSR", status: "CS Core", iconKey: "thymeleaf" },
      { name: "Maven", role: "BUILD & DEPENDENCIES", status: "Used in Projects", iconKey: "maven" },
      { name: "Google Gemini API", role: "USED IN PROJECTS · AI", status: "Used in Projects", iconKey: "gemini" },
      { name: "Whisper", role: "USED IN PROJECTS · AUDIO", status: "Used in Projects", iconKey: "whisper" },
      { name: "REST APIs (Fetch / JSON)", role: "USED IN PROJECTS · WEB APIS", status: "Used in Projects", iconKey: "rest" },
    ],
  },
  {
    id: "databases",
    layerCode: "L3",
    slabLabel: "L3 / DATABASE & STORAGE",
    title: "Database, ORM & Persistence",
    summary:
      "Relational schema modeling, SQL querying, and client/embedded persistence via MySQL, SQLite, Hibernate, and AsyncStorage.",
    keycaps: ["MySQL", "SQLite", "SQL", "Hibernate ORM", "AsyncStorage"],
    skills: [
      { name: "MySQL", role: "USED IN PROJECTS", status: "Used in Projects", iconKey: "mysql" },
      { name: "SQLite", role: "USED IN PROJECTS · EMBEDDED", status: "Used in Projects", iconKey: "sqlite" },
      { name: "SQL", role: "QUERYING & SCHEMAS", status: "Used in Projects", iconKey: "sql" },
      { name: "Hibernate", role: "ORM & ENTITY MAPPING", status: "Used in Projects", iconKey: "hibernate" },
      { name: "AsyncStorage", role: "USED IN PROJECTS · CAMPUSCARE", status: "Used in Projects", iconKey: "asyncstorage" },
      { name: "Database Management Fundamentals", role: "CS CORE", status: "CS Core", iconKey: "dbms" },
    ],
  },
  {
    id: "cs-fundamentals",
    layerCode: "L4",
    slabLabel: "L4 / CS FUNDAMENTALS",
    title: "Computer Science Fundamentals",
    summary: "Core undergraduate foundations guiding clean architecture and algorithmic thinking.",
    keycaps: ["DSA", "OOP", "Operating Systems", "DBMS"],
    skills: [
      { name: "Data Structures and Algorithms", role: "CS CORE · PRACTICE", status: "CS Core", iconKey: "dsa" },
      { name: "Object-Oriented Programming", role: "CS CORE · DESIGN", status: "CS Core", iconKey: "oop" },
      { name: "Operating Systems", role: "CS CORE · SYSTEMS", status: "CS Core", iconKey: "os" },
      { name: "Database Management Systems", role: "CS CORE · DATA", status: "CS Core", iconKey: "dbms" },
      { name: "Algorithmic Problem Solving", role: "CS CORE · LOGIC", status: "CS Core", iconKey: "problem" },
    ],
  },
  {
    id: "analytics",
    layerCode: "L5",
    slabLabel: "L5 / DATA & AI APPS",
    title: "Data Analytics & Retrieval",
    summary:
      "Python analytics, interactive Streamlit & Plotly dashboards, TF-IDF retrieval, and reporting tools.",
    keycaps: ["Streamlit", "Pandas", "Plotly", "TF-IDF", "NumPy (Learning)", "Tableau (Learning)"],
    skills: [
      { name: "Python", role: "DATA & AI WORKFLOWS", status: "Used in Projects", iconKey: "python" },
      { name: "Streamlit", role: "USED IN PROJECTS · APP UI", status: "Used in Projects", iconKey: "streamlit" },
      { name: "Pandas", role: "USED IN PROJECTS · DATA", status: "Used in Projects", iconKey: "pandas" },
      { name: "Plotly", role: "USED IN PROJECTS · CHARTS", status: "Used in Projects", iconKey: "plotly" },
      { name: "TF-IDF & Cosine Similarity", role: "USED IN PROJECTS · RAG", status: "Used in Projects", iconKey: "tfidf" },
      { name: "NumPy", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "numpy" },
      { name: "Excel & Google Sheets", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "excel" },
      { name: "Tableau", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "tableau" },
    ],
  },
  {
    id: "tools",
    layerCode: "L6",
    slabLabel: "L6 / DEVELOPER TOOLS",
    title: "Developer Tools",
    summary: "Version control and IDE tools used daily to write, debug, and collaborate on code.",
    keycaps: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"],
    skills: [
      { name: "Git", role: "VERSION CONTROL", status: "Used in Projects", iconKey: "git" },
      { name: "GitHub", role: "COLLABORATION", status: "Used in Projects", iconKey: "github" },
      { name: "VS Code", role: "WEB & PYTHON IDE", status: "Used in Projects", iconKey: "vscode" },
      { name: "IntelliJ IDEA", role: "JAVA IDE", status: "Used in Projects", iconKey: "intellij" },
    ],
  },
];
