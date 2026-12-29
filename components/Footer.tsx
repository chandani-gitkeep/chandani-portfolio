"use client";

import React from "react";
import { personalInfo } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative z-10 border-t border-[#121210]/14 py-8"
      style={{ paddingInline: "var(--pad)" }}
    >
      <div
        data-safe-zone
        className="mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-display-condensed text-lg uppercase text-[#121210]">
            {personalInfo.name}
          </span>
          <span className="font-mono-hud text-[10px] uppercase tracking-[0.08em] text-[#1d2bff]">
            {personalInfo.tagline}
          </span>
        </div>

        <p className="font-mono-hud text-[10px] uppercase tracking-[0.06em] text-[#8a867c]">
          © {year} {personalInfo.name} · Built with Next.js &amp; curiosity
        </p>
      </div>
    </footer>
  );
}
