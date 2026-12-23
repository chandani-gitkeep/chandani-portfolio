export interface AboutFocusItem {
  emphasis: string;
  label: string;
  accent?: boolean;
}

export const personalInfo = {
  name: "Chandani Chaurasiya",
  firstName: "CHANDANI",
  lastName: "Chaurasiya",
  logoText: "CC.",
  role: "Computer Science Student",
  subtitle: "Computer Science Student | Aspiring Software Engineer",
  degree: "B.Tech in Computer Science and Engineering",
  institute: "PW Institute of Innovation, Lucknow",
  university: "Medhavi Skills University",
  educationDuration: "2025–2029",
  expectedGraduation: "2029",
  location: "Lucknow, India",
  fullLocation: "Lucknow, Uttar Pradesh, India",
  email: "chandani.tech25@gmail.com",
  careerGoal: "Software Development Engineer",
  tagline: "Learn. Build. Contribute. Grow.",
  heroIntro:
    "Exploring software development, building meaningful projects, and learning through open-source collaboration.",
  resumes: [
    {
      id: "base",
      label: "Base Resume",
      path: "/Chandani_Chaurasiya_Base_Resume.pdf",
      downloadFilename: "Chandani_Chaurasiya_Base_Resume.pdf",
    },
    {
      id: "tech",
      label: "Tech Resume",
      path: "/Chandani_Chaurasiya_Tech_Resume.pdf",
      downloadFilename: "Chandani_Chaurasiya_Tech_Resume.pdf",
    },
  ],
  avatar: {
    src: "/images/chandani-hero-3d.png",
    alt: "Original 3D cartoon developer illustration of Chandani Chaurasiya",
  },
  social: {
    github: "https://github.com/chandanitech25-tech",
    githubHandle: "chandanitech25-tech",
    linkedin: "https://www.linkedin.com/in/chandani-chaurasiya-71a2b5397/",
    linkedinHandle: "in/chandani-chaurasiya",
    email: "mailto:chandani.tech25@gmail.com",
  },
} as const;

export const navItems = [
  { id: "about", label: "ABOUT" },
  { id: "stack", label: "STACK" },
  { id: "journey", label: "JOURNEY" },
  { id: "work", label: "WORK" },
  { id: "contact", label: "CONTACT" },
] as const;

export const aboutContent = {
  eyebrow: "01 / README.MD",
  headingPrefix: "BUILDING SOFTWARE",
  headingSuffix: "by",
  headingAccent: "learning.",
  paragraphs: [
    "I'm a Computer Science student at PW Institute of Innovation, Lucknow (Medhavi Skills University, 2025–2029), driven by curiosity about how real-world software works. For me, coding is about solving problems, exploring possibilities, and turning ideas into something useful.",
    "Currently, I'm focusing on backend development with Java and Spring Boot, sharpening Data Structures and Algorithms, and learning collaborative workflows through open-source projects—step by step toward becoming a Software Development Engineer.",
  ],
  focusGrid: [
    {
      emphasis: "B.Tech CSE",
      label: "PW IOI · MEDHAVI SKILLS UNIV (2025–2029)",
      accent: true,
    },
    {
      emphasis: "Backend",
      label: "JAVA · SPRING BOOT · HIBERNATE · MYSQL",
      accent: false,
    },
    {
      emphasis: "Open Source",
      label: "GIT · ISSUES · COLLABORATIVE WORKFLOWS",
      accent: true,
    },
    {
      emphasis: "Problem Solving",
      label: "DSA · PRACTICAL PROJECT BUILDING",
      accent: false,
    },
  ] satisfies AboutFocusItem[],
  interests: [
    { title: "Software Development", tag: "Primary" },
    { title: "Java & Backend Development", tag: "Core" },
    { title: "Frontend & Full-Stack", tag: "Core" },
    { title: "Open Source Development", tag: "Core" },
    { title: "Data Structures & Algorithms", tag: "Core" },
    { title: "Data Analytics", tag: "Exploratory" },
    { title: "AI & Machine Learning", tag: "Exploratory" },
    { title: "Technical Project Coordination", tag: "Exploratory" },
  ],
};

export const currentlyExploring = [
  "Backend Development",
  "Data Structures & Algorithms",
  "Open Source Contributions",
  "Full-Stack Development",
  "Data Analytics",
  "Real-World Project Building",
  "Software Development Internships",
] as const;

export const contactContent = {
  eyebrow: "05 / THE CORE",
  headingPrefix: "GOT SOMETHING TO BUILD?",
  headingAccent: "Let's create it.",
  description:
    "Open to software development internship opportunities, collaborative student projects, and open-source learning.",
  fallbackNotice:
    "No server endpoint configured — submitting validates your inputs and opens your email client addressed to chandani.tech25@gmail.com.",
};
