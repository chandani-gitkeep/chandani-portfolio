"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { personalInfo } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

const marqueeWords = ["LEARN", "BUILD", "CONTRIBUTE", "GROW"];

export function Projects() {
  const workSectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !workSectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const section = workSectionRef.current;
      if (!track || !section) return;

      const getScrollDist = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 72);

      const tween = gsap.to(track, {
        x: () => -getScrollDist(),
        ease: "none",
        scrollTrigger: {
          id: "work-pin",
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(1200, getScrollDist())}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="relative">
      {/* Architectural Outline Marquee Strip */}
      <div
        data-blur-zone
        className="relative z-10 overflow-hidden border-y border-[#121210]/14 bg-[#f2eee5]/60 py-5"
      >
        <div className="animate-marquee items-center gap-8">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              <span className="font-display-condensed outline-text text-[clamp(2.2rem,5.5vw,4.5rem)] uppercase leading-none">
                {word}
              </span>
              <span
                className="inline-block h-1.5 w-8 rounded-full bg-[#1d2bff]"
                aria-hidden="true"
              />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Pinned Horizontal Work Showcase on Desktop (>=1024px), Vertical on Mobile */}
      <section
        ref={workSectionRef}
        id="work"
        className="relative z-10 scroll-mt-20 overflow-hidden py-20 lg:flex lg:h-[100svh] lg:items-center lg:pt-14 lg:pb-0"
      >
        <div
          ref={trackRef}
          className="flex flex-col gap-10 lg:w-max lg:flex-row lg:items-center lg:gap-12"
          style={{ paddingInline: "var(--pad)" }}
        >
          {/* Opening Editorial Panel */}
          <div className="shrink-0 lg:w-[380px] lg:pr-6">
            <span className="eyebrow-tag">04 / DEPLOYMENTS</span>
            <h2 className="mt-4 font-display-condensed text-[clamp(2.5rem,5vw,4.35rem)] uppercase leading-[0.88] text-[#121210]">
              THINGS I&apos;VE{" "}
              <em className="font-serif-cobalt block lowercase">
                built.
              </em>
            </h2>
            <p className="mt-4 max-w-xs text-[15px] leading-[1.55] text-[#4a4841]">
              Selected completed software projects across Generative AI, RAG support automation, cross-platform apps, data visualization, and REST APIs.
            </p>
            <a
              data-blur-zone
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-hud mt-6 inline-flex items-center gap-1.5 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
            >
              <span>More Projects on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Horizontal Project Cards */}
          {projects.map((project) => (
            <article
              key={project.id}
              className="relative w-full shrink-0 pt-6 lg:w-[min(62rem,72vw)]"
            >
              {/* Outlined Numeral Behind Top-Right */}
              <span
                aria-hidden="true"
                className="font-display-condensed outline-numeral pointer-events-none absolute right-4 -top-2 z-0 select-none text-[5.2rem] leading-none sm:right-8 sm:text-[7rem]"
              >
                {project.index}
              </span>

              <div className="paper-card relative z-10 grid overflow-hidden rounded-[1.5rem] lg:h-[min(29rem,62vh)] lg:grid-cols-12">
                {/* Left Periwinkle Dotted Cover Pane */}
                <div className="dot-cover flex min-w-0 items-center justify-center p-5 sm:p-8 lg:col-span-6">
                  <div className="w-full min-w-0 overflow-hidden rounded-xl border-[1.5px] border-[#121210] bg-[#fbf9f4] shadow-[8px_8px_0_#1d2bff] sm:shadow-[10px_10px_0_#1d2bff]">
                    <div className="flex items-center justify-between border-b border-[#121210]/15 bg-[#f2eee5] px-3 py-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5a1f]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#121210]/25" />
                      </div>
                      <span className="font-mono-hud truncate text-[10px] text-[#4a4841]">
                        {project.id}
                      </span>
                    </div>

                    {project.screenshot ? (
                      <div className="relative aspect-[16/10] w-full bg-[#121210]">
                        <Image
                          src={project.screenshot.src}
                          alt={project.screenshot.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 520px"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] flex-col justify-between bg-[#fbf9f4] p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.07em] text-[#1d2bff]">
                            {project.status}
                          </span>
                          <span className="font-mono-hud truncate text-[10px] text-[#8a867c]">
                            {project.techStack.slice(0, 3).join(" · ")}
                          </span>
                        </div>
                        <div>
                          <p className="font-display-condensed text-2xl uppercase leading-none text-[#121210] sm:text-3xl">
                            {project.name}
                          </p>
                          <ul className="mt-3 space-y-1">
                            {project.features.slice(0, 3).map((f) => (
                              <li
                                key={f}
                                className="font-mono-hud truncate text-[10px] text-[#4a4841]"
                              >
                                + {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Details Pane */}
                <div className="flex min-w-0 flex-col justify-between p-6 sm:p-7 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.08em] text-[#1d2bff]">
                        {project.category}
                      </span>
                      <span className="text-[#8a867c]" aria-hidden="true">·</span>
                      <span className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.08em] text-[#ff5a1f]">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display-condensed text-[1.95rem] uppercase leading-[0.9] text-[#121210] sm:text-[2.25rem]">
                      {project.name}
                    </h3>

                    {project.subtitle && (
                      <p className="font-serif-cobalt mt-1 text-[1.1rem] leading-snug">
                        {project.subtitle}
                      </p>
                    )}

                    <p className="mt-2.5 text-[14px] leading-[1.52] text-[#4a4841] sm:text-[15px]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-hud rounded-full border border-[#121210]/14 bg-[#f2eee5]/70 px-2.5 py-0.5 text-[10px] text-[#121210]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#121210]/12 pt-4">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.watchDemoUrl && (
                      <a
                        href={project.watchDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                      >
                        <span>Watch Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.linkedinPostUrl && (
                      <a
                        href={project.linkedinPostUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                      >
                        <span>LinkedIn Post</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="font-mono-hud ml-auto cursor-pointer text-[11px] font-medium uppercase tracking-[0.08em] text-[#1d2bff] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff]"
                    >
                      Project Details +
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* End Cap CTA on Desktop */}
          <div
            data-blur-zone
            className="hidden shrink-0 lg:flex lg:w-[260px] lg:flex-col lg:items-start lg:justify-center lg:pl-4"
          >
            <span className="font-mono-hud text-[10px] uppercase tracking-[0.08em] text-[#8a867c]">
              MORE REPOSITORIES
            </span>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 font-display-condensed text-3xl uppercase leading-tight text-[#121210] transition hover:text-[#1d2bff]"
            >
              EXPLORE ALL ON{" "}
              <em className="font-serif-cobalt block lowercase">github ↗</em>
            </a>
          </div>
        </div>
      </section>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121210]/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="paper-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[1.5rem] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#121210]/15 text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-hud block pr-12 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d2bff]">
                PROJECT {selectedProject.index} · {selectedProject.category} · {selectedProject.status}
              </span>

              <h3
                id="project-modal-title"
                className="mt-2 font-display-condensed text-3xl uppercase text-[#121210]"
              >
                {selectedProject.name}
              </h3>

              {selectedProject.subtitle && (
                <p className="font-serif-cobalt mt-0.5 text-xl">
                  {selectedProject.subtitle}
                </p>
              )}

              <div className="mt-4">
                <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#121210]">
                  PROJECT OVERVIEW
                </p>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-[#4a4841]">
                  {selectedProject.longDescription}
                </p>
              </div>

              {selectedProject.contextNote && (
                <p className="font-mono-hud mt-3 rounded-xl border border-[#1d2bff]/25 bg-[#dfe2ff]/45 px-3.5 py-2 text-[11px] text-[#121210]">
                  {selectedProject.contextNote}
                </p>
              )}

              {selectedProject.screenshot && (
                <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-xl border border-[#121210]/15">
                  <Image
                    src={selectedProject.screenshot.src}
                    alt={selectedProject.screenshot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 620px"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#121210]/12 bg-[#f2eee5]/65 p-4">
                  <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d2bff]">
                    PROBLEM STATEMENT
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4a4841]">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div className="rounded-xl border border-[#121210]/12 bg-[#f2eee5]/65 p-4">
                  <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d2bff]">
                    IMPLEMENTED SOLUTION
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4a4841]">
                    {selectedProject.implementedSolution}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#121210]">
                  KEY FEATURES
                </p>
                <ul className="mt-2 space-y-1.5">
                  {selectedProject.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#4a4841]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1d2bff]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.additionalScreenshots &&
                selectedProject.additionalScreenshots.length > 0 && (
                  <div className="mt-4">
                    <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#121210]">
                      OUTPUT PREVIEW
                    </p>
                    <div className="mt-2 grid gap-3">
                      {selectedProject.additionalScreenshots.map((shot) => (
                        <div
                          key={shot.src}
                          className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[#121210]/15 bg-[#121210]"
                        >
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 620px"
                            className="object-cover object-center"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              <div className="mt-5">
                <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#121210]">
                  TECHNOLOGY STACK
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-hud rounded-full border border-[#121210]/14 bg-[#f2eee5]/80 px-2.5 py-0.5 text-[10px] text-[#121210]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#121210]">
                  MY CONTRIBUTION
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.58] text-[#4a4841]">
                  {selectedProject.contribution}
                </p>
              </div>

              {selectedProject.availabilityNote && (
                <p className="mt-5 rounded-xl border border-[#121210]/14 bg-[#f2eee5] px-4 py-3 text-xs text-[#4a4841]">
                  {selectedProject.availabilityNote}
                </p>
              )}

              {(selectedProject.githubUrl ||
                selectedProject.liveDemoUrl ||
                selectedProject.watchDemoUrl ||
                selectedProject.linkedinPostUrl) && (
                <div className="mt-6 flex flex-wrap gap-5 border-t border-[#121210]/12 pt-5">
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#1d2bff]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {selectedProject.watchDemoUrl && (
                    <a
                      href={selectedProject.watchDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] hover:border-[#1d2bff] hover:text-[#1d2bff]"
                    >
                      <span>Watch Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] hover:border-[#1d2bff] hover:text-[#1d2bff]"
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {selectedProject.linkedinPostUrl && (
                    <a
                      href={selectedProject.linkedinPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] hover:border-[#1d2bff] hover:text-[#1d2bff]"
                    >
                      <span>LinkedIn Post</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
