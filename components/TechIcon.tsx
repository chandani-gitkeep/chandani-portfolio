"use client";

import React from "react";
import {
  SiGithub,
  SiLeetcode,
  SiHackerrank,
  SiCodechef,
  SiGeeksforgeeks,
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiSpringboot,
  SiHibernate,
  SiThymeleaf,
  SiApachemaven,
  SiMysql,
  SiGit,
  SiIntellijidea,
  SiNumpy,
  SiGooglesheets,
  SiApachetomcat,
  SiTypescript,
  SiStreamlit,
  SiPandas,
  SiPlotly,
  SiSqlite,
  SiGooglegemini,
  SiExpo,
} from "react-icons/si";
import { FaJava, FaFileExcel } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import {
  Database,
  Cpu,
  Binary,
  Boxes,
  Workflow,
  Table2,
  Code2,
  AudioLines,
  PenTool,
  SearchCode,
  BarChart3,
  Globe,
  HardDrive,
} from "lucide-react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

function Css3Mark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
    </svg>
  );
}

function TableauMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11.65 1.5h.7v2.45h2.45v.7h-2.45v2.45h-.7V4.65H9.2v-.7h2.45V1.5zm-6.5 4.8h.65v2.15h2.15v.65H5.8v2.15h-.65V9.1H3v-.65h2.15V6.3zm13.05 0h.65v2.15H21v.65h-2.15v2.15h-.65V9.1h-2.15v-.65h2.15V6.3zm-6.6 3.3h.8v3.1h3.1v.8h-3.1v3.1h-.8v-3.1H8.5v-.8h3.1V9.6zm-6.45 4.15h.65v2.15h2.15v.65H5.8v2.15h-.65v-2.15H3v-.65h2.15v-2.15zm13.05 0h.65v2.15H21v.65h-2.15v2.15h-.65v-2.15h-2.15v-.65h2.15v-2.15zM11.65 17h.7v2.45h2.45v.7h-2.45V22.6h-.7v-2.45H9.2v-.7h2.45V17z" />
    </svg>
  );
}

export function TechIcon({ iconKey, className = "h-5 w-5" }: TechIconProps) {
  switch (iconKey) {
    case "java":
      return <FaJava className={`${className} text-[#d9480f]`} />;
    case "python":
      return <SiPython className={`${className} text-[#2563eb]`} />;
    case "cpp":
      return <SiCplusplus className={`${className} text-[#1d2bff]`} />;
    case "javascript":
      return <SiJavascript className={`${className} text-[#ca8a04]`} />;
    case "typescript":
      return <SiTypescript className={`${className} text-[#2563eb]`} />;
    case "canvas":
      return <PenTool className={`${className} text-[#1d2bff]`} />;
    case "gemini":
      return <SiGooglegemini className={`${className} text-[#1d2bff]`} />;
    case "whisper":
      return <AudioLines className={`${className} text-[#ff5a1f]`} />;
    case "sqlite":
      return <SiSqlite className={`${className} text-[#0284c7]`} />;
    case "streamlit":
      return <SiStreamlit className={`${className} text-[#e11d48]`} />;
    case "pandas":
      return <SiPandas className={`${className} text-[#121210]`} />;
    case "plotly":
      return <SiPlotly className={`${className} text-[#1d2bff]`} />;
    case "tfidf":
      return <SearchCode className={`${className} text-[#1d2bff]`} />;
    case "html5":
      return <SiHtml5 className={`${className} text-[#ea580c]`} />;
    case "css3":
      return <Css3Mark className={`${className} text-[#1d4ed8]`} />;
    case "react":
      return <SiReact className={`${className} text-[#0284c7]`} />;
    case "expo":
      return <SiExpo className={`${className} text-[#121210]`} />;
    case "recharts":
      return <BarChart3 className={`${className} text-[#1d2bff]`} />;
    case "rest":
      return <Globe className={`${className} text-[#0284c7]`} />;
    case "asyncstorage":
      return <HardDrive className={`${className} text-[#ff5a1f]`} />;
    case "nextjs":
      return <SiNextdotjs className={`${className} text-[#121210]`} />;
    case "tailwind":
      return <SiTailwindcss className={`${className} text-[#0d9488]`} />;
    case "springboot":
      return <SiSpringboot className={`${className} text-[#16a34a]`} />;
    case "hibernate":
      return <SiHibernate className={`${className} text-[#b45309]`} />;
    case "servlets":
      return <SiApachetomcat className={`${className} text-[#d97706]`} />;
    case "thymeleaf":
      return <SiThymeleaf className={`${className} text-[#15803d]`} />;
    case "maven":
      return <SiApachemaven className={`${className} text-[#be123c]`} />;
    case "mysql":
      return <SiMysql className={`${className} text-[#0369a1]`} />;
    case "sql":
      return <Table2 className={`${className} text-[#1d2bff]`} />;
    case "dbms":
      return <Database className={`${className} text-[#1d2bff]`} />;
    case "dsa":
      return <Binary className={`${className} text-[#1d2bff]`} />;
    case "oop":
      return <Boxes className={`${className} text-[#ff5a1f]`} />;
    case "os":
      return <Cpu className={`${className} text-[#121210]`} />;
    case "problem":
      return <Workflow className={`${className} text-[#1d2bff]`} />;
    case "git":
      return <SiGit className={`${className} text-[#ea580c]`} />;
    case "github":
      return <SiGithub className={`${className} text-[#121210]`} />;
    case "vscode":
      return <VscVscode className={`${className} text-[#0284c7]`} />;
    case "intellij":
      return <SiIntellijidea className={`${className} text-[#121210]`} />;
    case "numpy":
      return <SiNumpy className={`${className} text-[#1d4ed8]`} />;
    case "excel":
      return <FaFileExcel className={`${className} text-[#15803d]`} />;
    case "sheets":
      return <SiGooglesheets className={`${className} text-[#16a34a]`} />;
    case "tableau":
      return <TableauMark className={`${className} text-[#1d2bff]`} />;
    case "leetcode":
      return <SiLeetcode className={`${className} text-[#d97706]`} />;
    case "hackerrank":
      return <SiHackerrank className={`${className} text-[#16a34a]`} />;
    case "codechef":
      return <SiCodechef className={`${className} text-[#7c3aed]`} />;
    case "geeksforgeeks":
      return <SiGeeksforgeeks className={`${className} text-[#15803d]`} />;
    default:
      return <Code2 className={`${className} text-[#1d2bff]`} />;
  }
}
