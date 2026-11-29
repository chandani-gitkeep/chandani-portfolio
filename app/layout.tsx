import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Martian_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://chandani-chaurasiya-portfolio.vercel.app"
  ),
  title: "Chandani Chaurasiya | Computer Science Student & Aspiring Software Engineer",
  description:
    "Personal developer portfolio of Chandani Chaurasiya — B.Tech Computer Science student at PW Institute of Innovation, Lucknow. Exploring software development, building meaningful projects, and learning through open-source collaboration.",
  keywords: [
    "Chandani Chaurasiya",
    "Computer Science Student",
    "Aspiring Software Engineer",
    "Java Developer",
    "Spring Boot",
    "Backend Development",
    "PW Institute of Innovation",
    "Developer Portfolio",
    "Open Source",
  ],
  authors: [{ name: "Chandani Chaurasiya", url: "https://github.com/chandanitech25-tech" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Chandani Chaurasiya | Computer Science Student & Aspiring Software Engineer",
    description:
      "Learn. Build. Contribute. Grow. Explore projects, technical stack, coding profiles, and learning journey of Chandani Chaurasiya.",
    siteName: "Chandani Chaurasiya Portfolio",
    images: [
      {
        url: "/images/chandani-hero-3d.png",
        width: 896,
        height: 1200,
        alt: "Chandani Chaurasiya — 3D Developer Character",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chandani Chaurasiya | Computer Science Student & Aspiring Software Engineer",
    description:
      "B.Tech CSE student focused on Java, Spring Boot, DSA, and open-source learning.",
    images: ["/images/chandani-hero-3d.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${martian.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#1d2bff]/15 selection:text-[#1d2bff]">
        <div className="grain-overlay" aria-hidden="true" />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
