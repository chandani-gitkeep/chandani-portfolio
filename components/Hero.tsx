"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/profile";

const heroKeycaps = ["Java", "Spring Boot", "Python", "JavaScript", "MySQL"];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16"
      style={{ paddingInline: "var(--pad)" }}
    >
      {/* Subtle floating matte 3D-inspired geometric accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -10, 0], rotate: [12, 20, 12] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[4%] bottom-[26%] hidden h-7 w-7 rounded-full border-[6px] border-[#1d2bff] opacity-85 lg:block"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 8, 0], rotate: [0, 14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[31%] bottom-[13%] hidden h-9 w-9 rotate-12 rounded-lg bg-[#fbf9f4] shadow-md border border-[#121210]/10 lg:block"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[45%] top-[56%] hidden h-4 w-4 rotate-45 bg-[#e9e4d8] shadow-sm border border-[#121210]/15 lg:block"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] items-center gap-10 lg:grid-cols-12 lg:gap-4">
        {/* Left Headline + Concise Intro */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <h1 className="select-none">
            <span className="font-display-condensed block text-[clamp(3.35rem,11.5vw,9.2rem)] leading-[0.82] uppercase text-[#121210]">
              {personalInfo.firstName}
            </span>
            <span className="font-serif-cobalt mt-1 block text-[clamp(3.15rem,9.2vw,7.4rem)] leading-[0.86]">
              {personalInfo.lastName}
            </span>
          </h1>

          {/* Compact Student Identity & Intro */}
          <div className="mt-7 max-w-lg space-y-2.5">
            <p className="font-mono-hud text-[11px] font-medium uppercase tracking-[0.12em] text-[#4a4841]">
              {personalInfo.role} <span className="mx-1.5 text-[#ff5a1f]">■</span>{" "}
              {personalInfo.location}
            </p>
            <p className="text-[16px] leading-[1.55] text-[#4a4841] sm:text-[17px]">
              {personalInfo.heroIntro}
            </p>
          </div>

          {/* Compact Architectural Links */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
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

            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-hud inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#4a4841] transition hover:text-[#1d2bff]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-hud inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#4a4841] transition hover:text-[#1d2bff]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right: 3D Cartoon Character Standing on Beveled Keycap Platform */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="relative mx-auto flex w-full max-w-[440px] flex-col items-center lg:col-span-5 lg:max-w-[480px]"
        >
          {/* Full-Body Character Render */}
          <div className="relative z-10 -mb-12 aspect-[896/1200] w-[260px] sm:w-[320px] lg:w-[345px]">
            <Image
              src={personalInfo.avatar.src}
              alt={personalInfo.avatar.alt}
              fill
              priority
              sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 345px"
              className="object-contain drop-shadow-[0_18px_28px_rgba(18,18,16,0.16)]"
            />
          </div>

          {/* Tilted Off-White Architectural Platform with Keycap Tiles */}
          <div className="relative w-full max-w-[420px] pt-2">
            <div className="rounded-[20px] border border-[#121210]/15 bg-[#fbf9f4] p-3.5 shadow-[inset_0_2px_0_#ffffff,0_10px_0_#d8d2c3,0_26px_42px_-18px_rgba(18,18,16,0.28)] sm:p-4">
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {heroKeycaps.map((tech, idx) => (
                  <div
                    key={tech}
                    className={`keycap-tile flex items-center justify-center rounded-xl px-2 py-2.5 text-center font-mono-hud text-[10px] font-medium tracking-tight text-[#121210] sm:text-[11px] ${
                      idx === 4 ? "col-span-2" : ""
                    }`}
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
            {/* Bottom mobile fade into paper */}
            <div
              className="pointer-events-none absolute inset-x-0 -bottom-4 h-6 bg-gradient-to-b from-transparent to-[#f2eee5] lg:hidden"
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
