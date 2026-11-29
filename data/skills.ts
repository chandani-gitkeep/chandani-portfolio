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
    summary: "Core languages used across backend engineering, web interfaces, and algorithmic practice.",
    keycaps: ["Java", "Python", "C++", "JavaScript"],
    skills: [
      { name: "Java", role: "USED IN PROJECTS · BACKEND", status: "Used in Projects", iconKey: "java" },
      { name: "Python", role: "USED IN PROJECTS · DATA", status: "Used in Projects", iconKey: "python" },
      { name: "C++", role: "CS CORE · ALGORITHMS", status: "CS Core", iconKey: "cpp" },
      { name: "JavaScript", role: "USED IN PROJECTS · WEB", status: "Used in Projects", iconKey: "javascript" },
    ],
  },
  {
    id: "frontend",
    layerCode: "L1",
    slabLabel: "L1 / FRONTEND",
    title: "Frontend Development",
    summary: "Building responsive interfaces while actively learning React, Next.js, and Tailwind CSS.",
    keycaps: ["HTML5", "CSS3", "JavaScript", "React (Learning)", "Next.js (Learning)", "Tailwind (Learning)"],
    skills: [
      { name: "HTML5", role: "USED IN PROJECTS", status: "Used in Projects", iconKey: "html5" },
      { name: "CSS3", role: "USED IN PROJECTS", status: "Used in Projects", iconKey: "css3" },
      { name: "JavaScript", role: "USED IN PROJECTS", status: "Used in Projects", iconKey: "javascript" },
      { name: "React.js", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "react" },
      { name: "Next.js", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "nextjs" },
      { name: "Tailwind CSS", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "tailwind" },
    ],
  },
  {
    id: "backend",
    layerCode: "L2",
    slabLabel: "L2 / BACKEND",
    title: "Backend Development",
    summary: "Structured Java server-side engineering with Spring Boot, ORM mapping, and templating.",
    keycaps: ["Java", "Spring Boot", "Hibernate", "Servlets", "Thymeleaf", "Maven"],
    skills: [
      { name: "Java", role: "CORE SERVER LANGUAGE", status: "Used in Projects", iconKey: "java" },
      { name: "Spring Boot", role: "USED IN PROJECTS · API", status: "Used in Projects", iconKey: "springboot" },
      { name: "Hibernate", role: "USED IN PROJECTS · ORM", status: "Used in Projects", iconKey: "hibernate" },
      { name: "Servlets", role: "USED IN PROJECTS · WEB", status: "Used in Projects", iconKey: "servlets" },
      { name: "Thymeleaf", role: "USED IN PROJECTS · SSR", status: "Used in Projects", iconKey: "thymeleaf" },
      { name: "Maven", role: "BUILD & DEPENDENCIES", status: "Used in Projects", iconKey: "maven" },
    ],
  },
  {
    id: "databases",
    layerCode: "L3",
    slabLabel: "L3 / DATABASE & ORM",
    title: "Database and ORM",
    summary: "Relational schema modeling, SQL querying, and persistent storage via Hibernate & MySQL.",
    keycaps: ["MySQL", "SQL", "Hibernate ORM", "DBMS"],
    skills: [
      { name: "MySQL", role: "USED IN PROJECTS", status: "Used in Projects", iconKey: "mysql" },
      { name: "SQL", role: "QUERYING & SCHEMAS", status: "Used in Projects", iconKey: "sql" },
      { name: "Hibernate", role: "ORM & ENTITY MAPPING", status: "Used in Projects", iconKey: "hibernate" },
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
    slabLabel: "L5 / DATA ANALYTICS",
    title: "Data Analytics",
    summary: "Exploratory data manipulation, spreadsheets, numerical Python, and visual reporting.",
    keycaps: ["Python", "NumPy (Learning)", "Excel (Learning)", "Sheets (Learning)", "Tableau (Learning)", "SQL"],
    skills: [
      { name: "Python", role: "DATA WORKFLOWS", status: "Used in Projects", iconKey: "python" },
      { name: "NumPy", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "numpy" },
      { name: "Microsoft Excel", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "excel" },
      { name: "Google Sheets", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "sheets" },
      { name: "Tableau", role: "CURRENTLY LEARNING", status: "Learning", iconKey: "tableau" },
      { name: "SQL", role: "DATA QUERYING", status: "Used in Projects", iconKey: "sql" },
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
      { name: "VS Code", role: "WEB EDITOR", status: "Used in Projects", iconKey: "vscode" },
      { name: "IntelliJ IDEA", role: "JAVA IDE", status: "Used in Projects", iconKey: "intellij" },
    ],
  },
];
