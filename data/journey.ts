export interface JourneyItem {
  id: string;
  branch: "main" | "program" | "hackathon";
  commitTag: string;
  title: string;
  organization: string;
  subtitle?: string;
  period: string;
  status: string;
  description: string;
  highlights: string[];
  technologies?: string[];
  actionLink?: {
    label: string;
    href: string;
  };
}

export const journeyItems: JourneyItem[] = [
  {
    id: "btech-cse",
    branch: "main",
    commitTag: "EDU · 2025–2029",
    title: "B.Tech in Computer Science and Engineering",
    organization: "PW Institute of Innovation, Lucknow",
    subtitle: "Affiliated with Medhavi Skills University · Expected Graduation: 2029",
    period: "2025 – 2029",
    status: "Pursuing",
    description:
      "Currently pursuing undergraduate studies in Computer Science and Engineering while building strong foundations in programming, backend software engineering, computer science core subjects, and algorithmic problem-solving.",
    highlights: [
      "Building practical applications with Java, Spring Boot, Hibernate, MySQL, and JavaScript",
      "Strengthening core CS fundamentals: DSA, OOP, Operating Systems, and DBMS",
      "Practicing structured problem solving across coding platforms",
    ],
    technologies: ["Java", "Python", "C++", "DSA", "OOP", "DBMS", "Operating Systems"],
  },
  {
    id: "open-source-program",
    branch: "program",
    commitTag: "BRANCH · OPEN-SOURCE",
    title: "Open Source Development Program",
    organization: "PW Institute of Innovation",
    period: "Ongoing",
    status: "Ongoing",
    description:
      "Participating in a structured open-source learning cohort focused on collaborative engineering workflows, code review etiquette, and understanding real-world repositories.",
    highlights: [
      "Git and GitHub version control and repository management",
      "Working with issues, branching strategies, and pull requests",
      "Collaborative development and exploring real-world codebases",
      "Preparing for open-source contribution programs such as Google Summer of Code (GSoC)",
    ],
    technologies: ["Git", "GitHub", "Collaborative Workflows", "Open Source"],
    actionLink: {
      label: "View Program Repository",
      href: "https://github.com/akashmeruva-cd/open-source-pw-ioi-batch-1",
    },
  },
  {
    id: "rift-2026-hackathon",
    branch: "hackathon",
    commitTag: "HACKATHON · WEB3",
    title: "RIFT 2026 Hackathon",
    organization: "Unstop / PW Institute of Innovation",
    subtitle: "Role: Participant · Track: Web3 / Blockchain — Open Innovation",
    period: "2026",
    status: "Participant",
    description:
      "Collaborated as a hackathon participant under the Web3 / Blockchain Open Innovation track, gaining hands-on team prototyping experience and exploring decentralized application tooling.",
    highlights: [
      "Explored Algorand blockchain concepts and AlgoKit developer tooling",
      "Collaborated with teammates on scoping and prototyping under time constraints",
      "Focused on practical problem-solving, rapid learning, and teamwork",
    ],
    technologies: ["Algorand", "AlgoKit", "Web3 Exploration", "Team Collaboration"],
  },
];
