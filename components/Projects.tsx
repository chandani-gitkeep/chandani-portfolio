"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, X } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { personalInfo } from "@/data/profile";

const marqueeWords = ["LEARN", "BUILD", "CONTRIBUTE", "GROW"];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="work" className="relative overflow-x-clip pb-20 sm:pb-28">
      {/* Architectural Outline Marquee Strip */}
      <div className="overflow-hidden border-y border-[#121210]/14 bg-[#f2eee5]/60 py-5">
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

      {/* Main Selected Work Container */}
      <div className="mx-auto w-full max-w-[1360px] pt-20 sm:pt-24" style={{ paddingInline: "var(--pad)" }}>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow-tag">04 / DEPLOYMENTS</span>
            <h2 className="mt-4 font-display-condensed text-[clamp(2.4rem,5.5vw,4.35rem)] uppercase leading-[0.88] text-[#121210]">
              THINGS I&apos;VE{" "}
              <em className="font-serif-cobalt lowercase">
                built
              </em>
            </h2>
          </div>

          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-hud inline-flex items-center gap-1.5 self-start border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff] sm:self-auto"
          >
            <span>More Projects on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Reference-Styled Split-Pane Project Cards */}
        <div className="mt-14 space-y-12">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="relative pt-6"
            >
              {/* Giant Outlined Index Numeral Behind Top-Right */}
              <span
                aria-hidden="true"
                className="font-display-condensed outline-numeral pointer-events-none absolute right-4 -top-2 z-0 select-none text-[5.5rem] leading-none sm:right-8 sm:text-[7.5rem]"
              >
                {project.index}
              </span>

              <div className="paper-card relative z-10 grid overflow-hidden rounded-[1.5rem] lg:grid-cols-12">
                {/* Left Periwinkle Dot-Grid Cover Pane */}
                <div className="dot-cover flex min-w-0 items-center justify-center p-5 sm:p-9 lg:col-span-6">
                  <div className="w-full min-w-0 overflow-hidden rounded-xl border-[1.5px] border-[#121210] bg-[#fbf9f4] shadow-[8px_8px_0_#1d2bff] sm:shadow-[10px_10px_0_#1d2bff]">
                    {/* Browser Chrome Bar */}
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
                          sizes="(max-width: 1024px) 100vw, 560px"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] flex-col justify-between bg-[#fbf9f4] p-5 sm:p-6">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.07em] text-[#1d2bff]">
                            {project.status}
                          </span>
                          <span className="font-mono-hud text-[10px] text-[#8a867c]">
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
                <div className="flex min-w-0 flex-col justify-between p-6 sm:p-9 lg:col-span-6">
                  <div>
                    <p className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.08em] text-[#1d2bff]">
                      {project.status} · {project.techStack.slice(0, 4).join(" · ")}
                    </p>

                    <h3 className="mt-2.5 font-display-condensed text-[2rem] uppercase leading-[0.9] text-[#121210] sm:text-[2.45rem]">
                      {project.name}
                    </h3>

                    <p className="mt-3.5 text-[15px] leading-[1.58] text-[#4a4841]">
                      {project.shortDescription}
                    </p>

                    {/* Compact Tech Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-hud rounded-full border border-[#121210]/14 bg-[#f2eee5]/70 px-2.5 py-0.5 text-[10px] text-[#121210]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.plannedStack?.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-hud rounded-full border border-dashed border-[#ff5a1f]/50 bg-[#ff5a1f]/10 px-2.5 py-0.5 text-[10px] text-[#121210]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links Footer */}
                  <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#121210]/12 pt-5">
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

                    {!project.githubUrl && !project.liveDemoUrl && (
                      <span className="font-mono-hud text-[10px] uppercase tracking-[0.06em] text-[#8a867c]">
                        Links pending publication
                      </span>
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
            </motion.article>
          ))}
        </div>
      </div>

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

              <span className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d2bff]">
                PROJECT {selectedProject.index} · {selectedProject.status}
              </span>

              <h3
                id="project-modal-title"
                className="mt-2 font-display-condensed text-3xl uppercase text-[#121210]"
              >
                {selectedProject.name}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.6] text-[#4a4841]">
                {selectedProject.longDescription}
              </p>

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

              <div className="mt-6">
                <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#121210]">
                  IMPLEMENTED FEATURES
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {selectedProject.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#4a4841]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1d2bff]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.plannedFeatures && selectedProject.plannedFeatures.length > 0 && (
                <div className="mt-5">
                  <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#ff5a1f]">
                    PLANNED FUNCTIONALITY
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {selectedProject.plannedFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-[#4a4841]">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5a1f]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.availabilityNote && (
                <p className="mt-5 rounded-xl border border-[#121210]/14 bg-[#f2eee5] px-4 py-3 text-xs text-[#4a4841]">
                  {selectedProject.availabilityNote}
                </p>
              )}

              {(selectedProject.githubUrl || selectedProject.liveDemoUrl) && (
                <div className="mt-6 flex flex-wrap gap-5 border-t border-[#121210]/12 pt-5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] hover:border-[#1d2bff] hover:text-[#1d2bff]"
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#1d2bff]"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
