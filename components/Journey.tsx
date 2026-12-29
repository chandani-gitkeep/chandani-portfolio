"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { journeyItems } from "@/data/journey";
import { certificates } from "@/data/certificates";
import { currentlyExploring } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const mainItems = journeyItems.filter((item) => item.branch !== "main");
  const eduItems = journeyItems.filter((item) => item.branch === "main");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !timelineRef.current || !progressLineRef.current) return;

    const tween = gsap.fromTo(
      progressLineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 75%",
          end: "bottom 75%",
          scrub: true,
        },
      }
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section
      id="journey"
      className="relative z-10 scroll-mt-20 py-20 sm:py-28"
      style={{ paddingInline: "var(--pad)" }}
    >
      <div className="mx-auto grid w-full max-w-[1360px] gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky Left Column */}
        <div data-safe-zone className="min-w-0 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <span className="eyebrow-tag">03 / GIT LOG --JOURNEY</span>

          <h2 className="mt-4 font-display-condensed text-[clamp(2.4rem,5.5vw,4.35rem)] uppercase leading-[0.88] text-[#121210]">
            LEARNING{" "}
            <em className="font-serif-cobalt block lowercase">
              history.
            </em>
          </h2>

          <p className="mt-4 max-w-sm text-[16px] leading-[1.55] text-[#4a4841]">
            Where I am studying, the open-source cohorts I participate in, and the hackathons and certifications from my journey so far.
          </p>

          <div className="paper-card mt-8 rounded-[1.2rem] p-5">
            <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d2bff]">
              CURRENTLY EXPLORING
            </p>
            <ul className="mt-3 space-y-2">
              {currentlyExploring.map((goal) => (
                <li
                  key={goal}
                  className="flex items-center gap-2 text-[13px] font-medium text-[#121210]"
                >
                  <span className="font-mono-hud text-[#ff5a1f]">+</span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Scroll-Progress Vertical Git-Log Timeline */}
        <div ref={timelineRef} data-safe-zone className="relative min-w-0 pl-7 sm:pl-10 lg:col-span-7">
          {/* Base Grey Line */}
          <div
            className="absolute bottom-4 left-2.5 top-3 w-[2px] bg-[#121210]/14 sm:left-3"
            aria-hidden="true"
          />
          {/* GSAP Scrubbed Cobalt Progress Line */}
          <div
            ref={progressLineRef}
            className="absolute bottom-4 left-2.5 top-3 w-[2px] origin-top bg-[#1d2bff] sm:left-3"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {/* Open Source Program & Hackathon Cards */}
            {mainItems.map((item) => (
              <article
                key={item.id}
                className="paper-card relative rounded-[1.3rem] p-5 sm:p-7"
              >
                <span
                  className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#1d2bff] bg-[#f2eee5] sm:-left-[35px]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1d2bff]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.07em] text-[#1d2bff]">
                    {item.commitTag}
                  </span>
                  <span className="font-mono-hud text-[10px] uppercase tracking-[0.06em] text-[#8a867c]">
                    {item.period} · {item.status}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display-condensed text-[1.6rem] uppercase leading-tight text-[#121210] sm:text-[1.85rem]">
                  {item.title}
                </h3>

                <p className="font-serif-cobalt mt-0.5 text-[1.25rem] leading-snug">
                  {item.organization}
                </p>

                {item.subtitle && (
                  <p className="font-mono-hud mt-1 text-[10px] uppercase tracking-[0.05em] text-[#8a867c]">
                    {item.subtitle}
                  </p>
                )}

                <p className="mt-3 text-[15px] leading-[1.55] text-[#4a4841]">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#4a4841]"
                    >
                      <span className="font-mono-hud mt-0.5 text-xs font-bold text-[#1d2bff]">
                        +
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {item.actionLink && (
                  <div className="mt-5 pt-2">
                    <a
                      href={item.actionLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-hud inline-flex items-center gap-1.5 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                    >
                      <span>{item.actionLink.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            ))}

            {/* Verified Certificates & Hackathon Participation Milestone */}
            <article className="paper-card relative rounded-[1.3rem] p-5 sm:p-7">
              <span
                className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#1d2bff] bg-[#f2eee5] sm:-left-[35px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#1d2bff]" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.07em] text-[#1d2bff]">
                  COMMIT · CREDENTIALS
                </span>
                <span className="font-mono-hud text-[10px] uppercase tracking-[0.06em] text-[#8a867c]">
                  VERIFIED PARTICIPATION
                </span>
              </div>

              <h3 className="mt-2.5 font-display-condensed text-[1.6rem] uppercase leading-tight text-[#121210] sm:text-[1.85rem]">
                Certificates &amp; Assessments
              </h3>

              <ul className="mt-4 space-y-2">
                {certificates.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#121210]/10 pb-2 text-[14px] text-[#4a4841] last:border-b-0 last:pb-0"
                  >
                    <span className="font-medium text-[#121210]">{cert.title}</span>
                    <span className="font-mono-hud text-[10px] uppercase text-[#8a867c]">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Forked Terracotta Education Branch */}
            <div className="relative pt-4 md:pl-10">
              <div
                className="pointer-events-none absolute -left-[18px] top-0 hidden h-12 w-12 rounded-bl-2xl border-b-2 border-l-2 border-[#ff5a1f] md:block sm:-left-[28px]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-6 left-[18px] top-12 hidden w-[2px] bg-[#ff5a1f] md:block sm:left-[12px]"
                aria-hidden="true"
              />

              <div className="space-y-6">
                {eduItems.map((edu) => (
                  <article
                    key={edu.id}
                    className="paper-card relative rounded-[1.3rem] p-5 sm:p-7"
                  >
                    <span
                      className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#ff5a1f] bg-[#f2eee5] md:-left-[35px]"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.07em] text-[#ff5a1f]">
                        BRANCH EDU · {edu.period}
                      </span>
                      <span className="font-mono-hud text-[10px] uppercase tracking-[0.06em] text-[#8a867c]">
                        {edu.status}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display-condensed text-[1.6rem] uppercase leading-tight text-[#121210] sm:text-[1.85rem]">
                      {edu.title}
                    </h3>

                    <p className="font-serif-cobalt mt-0.5 text-[1.25rem] leading-snug">
                      {edu.organization}
                    </p>

                    {edu.subtitle && (
                      <p className="font-mono-hud mt-1 text-[10px] uppercase tracking-[0.05em] text-[#8a867c]">
                        {edu.subtitle}
                      </p>
                    )}

                    <p className="mt-3 text-[15px] leading-[1.55] text-[#4a4841]">
                      {edu.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {edu.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#4a4841]"
                        >
                          <span className="font-mono-hud mt-0.5 text-xs font-bold text-[#ff5a1f]">
                            +
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
