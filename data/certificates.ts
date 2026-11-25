export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: "Hackathon" | "Assessment";
  issueDate?: string;
  credentialUrl?: string;
  imageSrc?: string;
  summary: string;
  statusNote: string;
}

export const certificates: CertificateItem[] = [
  {
    id: "adobe-hackathon-2026",
    title: "Adobe University Hackathon 2026 — Round 1 Online Assessment",
    issuer: "Unstop",
    category: "Assessment",
    issueDate: "2026",
    summary:
      "Participated in Round 1 Online Assessment of the Adobe University Hackathon 2026 hosted on Unstop.",
    statusNote: "Verified from resume · Credential image & URL editable",
  },
  {
    id: "nerds-hack-days-lucknow",
    title: "Nerds Hack Days, Lucknow — Participation",
    issuer: "Nerds Room",
    category: "Hackathon",
    summary:
      "Participated in Nerds Hack Days, Lucknow organized by Nerds Room, collaborating in a community hackathon environment.",
    statusNote: "Verified from resume · Date & credential image editable",
  },
  {
    id: "rift-26-hackathon",
    title: "RIFT '26 Hackathon — Participation",
    issuer: "Unstop · PW Institute of Innovation",
    category: "Hackathon",
    issueDate: "2026",
    summary:
      "Participated in RIFT '26 Hackathon under the Web3 / Blockchain — Open Innovation track, exploring Algorand and AlgoKit.",
    statusNote: "Grouped RIFT '26 credential · Image & URL editable",
  },
  {
    id: "coderush-2-0",
    title: "CodeRush 2.0 Hackathon — Participation",
    issuer: "BBDNIT",
    category: "Hackathon",
    summary:
      "Participated in CodeRush 2.0 Hackathon at BBDNIT, practicing rapid team ideation and problem solving.",
    statusNote: "Verified from resume · Date & credential image editable",
  },
];
