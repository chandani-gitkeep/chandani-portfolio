export type CertificateCategory =
  | "Hackathon Participation"
  | "Online Assessment"
  | "Course Completion"
  | "Achievement";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  previewImageSrc?: string;
  fileSrc?: string;
  fileType?: "image" | "pdf";
  downloadFilename?: string;
  summary: string;
  requiredUploadLabel?: string;
  statusNote: string;
}

export const certificates: CertificateItem[] = [
  {
    id: "nerds-hack-days-lucknow",
    title: "Nerds Hack Days, Lucknow — Certificate of Participation",
    issuer: "Nerds Room · Supported by MLH",
    category: "Hackathon Participation",
    issueDate: "30 Oct 2026",
    credentialId: "a61b3233-ae58-46a3-8b8d-b7df4f07e7ab",
    credentialUrl: "https://view.pok.tech/c/a61b3233-ae58-46a3-8b8d-b7df4f07e7ab",
    previewImageSrc: "/certificates/nerds-hack-days-lucknow.png",
    fileSrc: "/certificates/nerds-hack-days-lucknow.png",
    fileType: "image",
    downloadFilename: "Chandani_Nerds_Hack_Days_Lucknow_Certificate.png",
    summary:
      "Participated in Nerds Hack Days (Lucknow) organized by Nerds Room and supported by Major League Hacking (MLH). Verifiable digital credential issued via POK.",
    statusNote: "Original certificate verified via POK",
  },
  {
    id: "rift-26-hackathon",
    title: "RIFT '26 Hackathon — Certificate of Participation",
    issuer: "PW Institute of Innovation · Unstop Freedom Festival",
    category: "Hackathon Participation",
    issueDate: "26 Feb 2026",
    credentialId: "648eb225-e381-4347-8564-d28ed3b93300",
    credentialUrl: "https://unstop.com/certificate-preview/648eb225-e381-4347-8564-d28ed3b93300",
    previewImageSrc: "/certificates/rift-26-unstop-participation-preview.png",
    fileSrc: "/certificates/rift-26-unstop-participation.pdf",
    fileType: "pdf",
    downloadFilename: "Chandani_RIFT_26_Hackathon_Certificate.pdf",
    summary:
      "Participated as Team The Binary Brains in RIFT '26 Hackathon of Unstop Freedom Festival, organized by Physics Wallah Institute of Innovation on Unstop.",
    statusNote: "Original certificate PDF verified via Unstop (single consolidated RIFT '26 record)",
  },
  {
    id: "adobe-hackathon-2026",
    title: "Adobe University Hackathon 2026 — Round 1 Online Assessment",
    issuer: "Unstop",
    category: "Online Assessment",
    issueDate: "2026",
    summary:
      "Completed Round 1 Online Assessment in the Adobe University Hackathon 2026 hosted on Unstop.",
    requiredUploadLabel:
      "Adobe University Hackathon 2026 – Round 1 Online Assessment certificate (PDF/PNG)",
    statusNote:
      "Certificate file pending manual upload (LinkedIn & Unstop credential portals require account sign-in)",
  },
  {
    id: "coderush-2-0",
    title: "CodeRush 2.0 Hackathon — Certificate of Participation",
    issuer: "BBDNIT",
    category: "Hackathon Participation",
    summary:
      "Participated in CodeRush 2.0 Hackathon at BBDNIT, collaborating on rapid ideation and timed problem solving.",
    requiredUploadLabel:
      "CodeRush 2.0 Hackathon – Certificate of Participation, BBDNIT (PDF/PNG)",
    statusNote:
      "Certificate file and exact issue date pending manual upload (unavailable from public links without sign-in)",
  },
];
