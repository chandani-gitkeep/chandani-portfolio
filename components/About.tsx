"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { aboutContent, personalInfo } from "@/data/profile";
import { skillCategories } from "@/data/skills";

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-32"
      style={{ paddingInline: "var(--pad)" }}
    >
      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-12 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <span className="eyebrow-tag">{aboutContent.eyebrow}</span>

          <h2 className="mt-4 font-display-condensed text-[clamp(2.4rem,5.5vw,4.35rem)] uppercase leading-[0.88] text-[#121210]">
            {aboutContent.headingPrefix}{" "}
            <span className="block sm:inline">
              {aboutContent.headingSuffix}{" "}
              <em className="font-serif-cobalt not-italic italic lowercase">
                {aboutContent.headingAccent}
              </em>
            </span>
          </h2>

          <div className="mt-6 max-w-[36rem] space-y-4 text-[16px] leading-[1.58] text-[#4a4841] sm:text-[17px]">
            {aboutContent.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* 2x2 Architectural Focus Grid (Zero Fake Metrics) */}
          <div className="paper-card mt-9 grid max-w-[42rem] grid-cols-1 overflow-hidden rounded-[1.2rem] sm:grid-cols-2">
            {aboutContent.focusGrid.map((cell, idx) => (
              <div
                key={cell.emphasis}
                className={`p-5 sm:p-6 ${
                  idx % 2 === 0 ? "sm:border-r sm:border-[#121210]/14" : ""
                } ${idx < 2 ? "border-b border-[#121210]/14" : ""} ${
                  idx === 2 ? "border-b border-[#121210]/14 sm:border-b-0" : ""
                }`}
              >
                <p
                  className={`font-display-condensed text-[1.65rem] uppercase leading-none sm:text-[1.9rem] ${
                    cell.accent ? "text-[#1d2bff]" : "text-[#121210]"
                  }`}
                >
                  {cell.emphasis}
                </p>
                <p className="font-mono-hud mt-2.5 text-[10px] font-medium uppercase tracking-[0.06em] text-[#4a4841]">
                  {cell.label}
                </p>
              </div>
            ))}
          </div>

          {/* Compact Career Interests Strip + Resume Links */}
          <div className="mt-6 flex max-w-[42rem] flex-wrap items-center gap-2">
            {aboutContent.interests.map((item) => (
              <span
                key={item.title}
                className={`font-mono-hud rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.05em] ${
                  item.tag === "Primary"
                    ? "border-[#1d2bff] bg-[#dfe2ff]/70 text-[#1d2bff]"
                    : item.tag === "Exploratory"
                    ? "border-[#121210]/15 bg-[#e9e4d8]/70 text-[#4a4841]"
                    : "border-[#121210]/15 bg-[#fbf9f4] text-[#121210]"
                }`}
              >
                {item.title}
                {item.tag === "Exploratory" ? " · Exploring" : ""}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a
              href={personalInfo.resume.path}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-hud inline-flex items-center gap-1.5 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
            >
              <span>View Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={personalInfo.resume.path}
              download={personalInfo.resume.downloadFilename}
              className="font-mono-hud inline-flex items-center gap-1.5 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
            >
              <span>Download Resume</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Architectural Layer Plinth Preview (Desktop) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-center"
          aria-hidden="true"
        >
          <div className="w-full max-w-[390px] space-y-2.5">
            {skillCategories.slice(0, 5).map((cat, idx) => (
              <div
                key={cat.id}
                style={{ transform: `translateX(${idx * 4}px)` }}
                className="rounded-xl border border-[#121210]/15 bg-[#fbf9f4] px-4 py-3 shadow-[inset_0_1px_0_#ffffff,0_5px_0_#1e1d1a,0_12px_20px_-12px_rgba(18,18,16,0.3)]"
              >
                <span className="font-mono-hud text-[11px] font-semibold tracking-[0.08em] text-[#121210]">
                  {cat.slabLabel}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
