"use client";

import React from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/profile";

interface ResumeLinksProps {
  className?: string;
}

/**
 * Renders View Resume and Download PDF actions for each configured resume option.
 */
export function ResumeLinks({ className = "" }: ResumeLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2.5 ${className}`}>
      {personalInfo.resumes.map((resume) => (
        <div
          key={resume.id}
          data-blur-zone
          className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-[#121210]/15 bg-[#fbf9f4]/85 px-3.5 py-1.5 sm:rounded-full"
        >
          <span className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4a4841]">
            {resume.label}
          </span>
          <span className="text-[#121210]/20" aria-hidden="true">
            ·
          </span>
          <a
            href={resume.path}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${resume.label} (opens in a new tab)`}
            className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
          >
            <span>View Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={resume.path}
            download={resume.downloadFilename}
            aria-label={`Download ${resume.label} PDF`}
            className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
          >
            <span>Download PDF</span>
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>
  );
}
