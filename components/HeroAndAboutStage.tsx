"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { aboutContent, personalInfo } from "@/data/profile";
import { WebGLErrorBoundary, useWebGLSupport } from "./WebGLErrorBoundary";

gsap.registerPlugin(ScrollTrigger);

const HeroAboutPlinth3D = dynamic(() => import("./three/HeroAboutPlinth3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#1d2bff] border-t-transparent" />
    </div>
  ),
});

const heroKeycaps = ["Java", "Spring Boot", "Python", "JavaScript", "MySQL"];

function StaticCharacterFallback() {
  return (
    <div className="relative mx-auto flex w-full max-w-[420px] flex-col items-center">
      <div className="relative z-10 -mb-10 aspect-[896/1200] w-[250px] sm:w-[300px] lg:w-[340px]">
        <Image
          src={personalInfo.avatar.src}
          alt={personalInfo.avatar.alt}
          fill
          priority
          sizes="(max-width: 640px) 250px, (max-width: 1024px) 300px, 340px"
          className="object-contain drop-shadow-[0_18px_28px_rgba(18,18,16,0.16)]"
        />
      </div>
      <div className="w-full max-w-[390px] rounded-[20px] border border-[#121210]/15 bg-[#fbf9f4] p-3.5 shadow-[inset_0_2px_0_#ffffff,0_10px_0_#d8d2c3,0_26px_42px_-18px_rgba(18,18,16,0.28)]">
        <div className="grid grid-cols-3 gap-2">
          {heroKeycaps.map((tech, idx) => (
            <div
              key={tech}
              className={`keycap-tile flex items-center justify-center rounded-xl px-2 py-2.5 text-center font-mono-hud text-[10px] font-medium text-[#121210] ${
                idx === 4 ? "col-span-2" : ""
              }`}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroAndAboutStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const sticky3DRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const webglSupported = useWebGLSupport();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (!aboutRef.current || !stageRef.current) return;

      // Scrub 3D character + plinth camera from Hero (0) -> About (1)
      const stTransition = ScrollTrigger.create({
        trigger: aboutRef.current,
        start: "top bottom",
        end: "center center",
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      // Gently fade the right-hand character stage as user leaves About into Exploding Stack
      let fadeTween: gsap.core.Tween | null = null;
      if (sticky3DRef.current) {
        fadeTween = gsap.to(sticky3DRef.current, {
          opacity: 0,
          y: -36,
          ease: "power2.in",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "bottom 75%",
            end: "bottom 20%",
            scrub: true,
          },
        });
      }

      return () => {
        stTransition.kill();
        fadeTween?.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={stageRef} className="relative z-[3]">
      <div
        className="mx-auto grid w-full max-w-[1360px] lg:grid-cols-12 lg:gap-8"
        style={{ paddingInline: "var(--pad)" }}
      >
        {/* Left Scrolling Column: Hero + About */}
        <div className="min-w-0 lg:col-span-7">
          {/* HERO SECTION */}
          <section
            id="home"
            className="flex min-h-[100svh] flex-col justify-center pt-20 pb-10 sm:pt-24"
          >
            <h1 className="select-none">
              <span className="font-display-condensed block text-[clamp(3.35rem,11.2vw,9.2rem)] leading-[0.82] uppercase text-[#121210]">
                {personalInfo.firstName}
              </span>
              <span className="font-serif-cobalt mt-1 block text-[clamp(3.1rem,9vw,7.4rem)] leading-[0.86]">
                {personalInfo.lastName}
              </span>
            </h1>

            <div className="mt-7 max-w-lg space-y-2.5">
              <p className="font-mono-hud text-[11px] font-medium uppercase tracking-[0.12em] text-[#4a4841]">
                {personalInfo.role} <span className="mx-1.5 text-[#ff5a1f]">■</span>{" "}
                {personalInfo.location}
              </p>
              <p className="text-[16px] leading-[1.55] text-[#4a4841] sm:text-[17px]">
                {personalInfo.heroIntro}
              </p>
            </div>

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

            {/* Mobile/Tablet Fallback Character */}
            <div className="mt-10 lg:hidden">
              <StaticCharacterFallback />
            </div>
          </section>

          {/* ABOUT SECTION */}
          <section
            ref={aboutRef}
            id="about"
            className="flex min-h-[100svh] flex-col justify-center pt-28 pb-20 sm:pt-32 sm:pb-28"
          >
            <span className="eyebrow-tag">{aboutContent.eyebrow}</span>

            <h2 className="mt-4 font-display-condensed text-[clamp(2.4rem,5.5vw,4.35rem)] uppercase leading-[0.88] text-[#121210]">
              BUILDING SOFTWARE BY{" "}
              <em className="font-serif-cobalt block lowercase sm:inline">
                learning.
              </em>
            </h2>

            <div className="mt-6 max-w-[36rem] space-y-4 text-[16px] leading-[1.58] text-[#4a4841] sm:text-[17px]">
              {aboutContent.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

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
          </section>
        </div>

        {/* Right Sticky Persistent 3D Character + Emerging Stack Stage (Desktop >= 1024px) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div
            ref={sticky3DRef}
            className="sticky top-0 flex h-[100svh] items-center justify-center"
          >
            <div className="h-[96vh] w-[115%] -ml-[7%]">
              {webglSupported ? (
                <WebGLErrorBoundary fallback={<StaticCharacterFallback />}>
                  <HeroAboutPlinth3D scrollProgressRef={scrollProgressRef} />
                </WebGLErrorBoundary>
              ) : (
                <StaticCharacterFallback />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
