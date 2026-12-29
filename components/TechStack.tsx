"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCategories } from "@/data/skills";
import { TechIcon } from "./TechIcon";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { WebGLErrorBoundary, useWebGLSupport } from "./WebGLErrorBoundary";

gsap.registerPlugin(ScrollTrigger);

const ExplodingStack3D = dynamic(() => import("./three/ExplodingStack3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#1d2bff] border-t-transparent" />
    </div>
  ),
});

export function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const webglSupported = useWebGLSupport();
  const { scrollToProgress } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const total = skillCategories.length;

      const st = ScrollTrigger.create({
        id: "stack-pin",
        trigger: sectionRef.current,
        start: "top top",
        end: "+=3400",
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const idx = Math.min(
            total - 1,
            Math.max(0, Math.round(self.progress * (total - 1)))
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });

      pinTriggerRef.current = st;

      return () => {
        st.kill();
        pinTriggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const handleSelectLayer = (idx: number) => {
    setActiveIndex(idx);
    const st = pinTriggerRef.current;
    if (st && window.innerWidth >= 1024) {
      const frac = idx / Math.max(1, skillCategories.length - 1);
      const targetY = st.start + frac * (st.end - st.start);
      scrollToProgress(targetY);
    } else {
      scrollProgressRef.current = idx / Math.max(1, skillCategories.length - 1);
    }
  };

  const activeCategory = skillCategories[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="stack"
      className="relative z-10 flex min-h-[100svh] scroll-mt-20 items-center pt-20 pb-16 lg:h-[100svh] lg:pt-14 lg:pb-0"
      style={{ paddingInline: "var(--pad)" }}
    >
      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Active Layer Heading + Dynamic Hairline Skills */}
        <div className="min-w-0 lg:col-span-6">
          <span className="eyebrow-tag">02 / THE STACK</span>

          <h2 className="mt-3 font-display-condensed text-[clamp(2.3rem,5vw,4.1rem)] uppercase leading-[0.88] text-[#121210]">
            EVERYTHING{" "}
            <span className="block">
              I <em className="font-serif-cobalt lowercase">stand on</em>
            </span>
          </h2>

          {/* Active Layer Badge + Category */}
          <div className="mt-7">
            <div className="flex items-start gap-4">
              <span className="font-display-condensed text-[3.2rem] leading-[0.82] text-[#1d2bff] sm:text-[3.8rem]">
                {activeCategory.layerCode}
              </span>
              <div className="min-w-0">
                <h3 className="font-display-condensed text-2xl uppercase tracking-tight text-[#121210] sm:text-[1.75rem]">
                  {activeCategory.title}
                </h3>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-[#4a4841]">
                  {activeCategory.summary}
                </p>
              </div>
            </div>

            {/* Hairline Skill Rows */}
            <div data-blur-zone className="mt-5 border-t border-[#121210]/14">
              {activeCategory.skills.map((skill) => (
                <div
                  key={`${activeCategory.id}-${skill.name}`}
                  className="group flex min-w-0 items-center justify-between gap-3 border-b border-[#121210]/14 px-2.5 py-2.5 transition-colors hover:bg-[#ff5a1f]/12"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <TechIcon iconKey={skill.iconKey} className="h-[18px] w-[18px] shrink-0" />
                    <span className="truncate text-[15px] font-semibold text-[#121210] transition-colors group-hover:text-[#ff5a1f]">
                      {skill.name}
                    </span>
                  </div>
                  <span
                    className={`font-mono-hud shrink-0 text-[10px] uppercase tracking-[0.06em] ${
                      skill.status === "Learning"
                        ? "font-semibold text-[#1d2bff]"
                        : "text-[#8a867c] group-hover:text-[#121210]"
                    }`}
                  >
                    {skill.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom L0..L6 Layer Indicator / Switcher */}
          <div
            data-blur-zone
            role="tablist"
            aria-label="Technical stack categories"
            className="mt-6 flex w-fit flex-wrap gap-x-3.5 gap-y-2"
          >
            {skillCategories.map((cat, idx) => {
              const selected = idx === activeIndex;
              const shortName =
                cat.id === "cs-fundamentals"
                  ? "CORE CS"
                  : cat.id === "analytics"
                  ? "ANALYTICS"
                  : cat.id === "tools"
                  ? "TOOLS"
                  : cat.title.split(" ")[0].replace(/,$/, "");
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectLayer(idx)}
                  className={`font-mono-hud cursor-pointer text-left text-[10px] uppercase tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff] ${
                    selected
                      ? "border-b-2 border-[#1d2bff] pb-0.5 font-semibold text-[#1d2bff]"
                      : "pb-0.5 text-[#8a867c] hover:text-[#121210]"
                  }`}
                >
                  {cat.layerCode} {shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Exploding 3D Stack WebGL Scene (Desktop) + Mobile Fallback */}
        <div className="min-w-0 lg:col-span-6">
          {/* Desktop Genuine 3D Exploding Stack */}
          <div data-blur-zone className="hidden h-[88vh] w-[110%] -ml-[5%] lg:block">
            {webglSupported ? (
              <WebGLErrorBoundary
                fallback={<StackFallbackPanel activeCategory={activeCategory} />}
              >
                <ExplodingStack3D
                  scrollProgressRef={scrollProgressRef}
                  activeIndex={activeIndex}
                />
              </WebGLErrorBoundary>
            ) : (
              <StackFallbackPanel activeCategory={activeCategory} />
            )}
          </div>

          {/* Mobile/Tablet Clean Slab Fallback */}
          <div className="lg:hidden">
            <StackFallbackPanel activeCategory={activeCategory} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StackFallbackPanel({
  activeCategory,
}: {
  activeCategory: (typeof skillCategories)[number];
}) {
  return (
    <div className="paper-card rounded-[1.2rem] p-5">
      <p className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d2bff]">
        {activeCategory.slabLabel}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        {activeCategory.keycaps.map((cap) => (
          <div
            key={cap}
            className="keycap-tile rounded-xl px-3 py-2.5 text-center font-mono-hud text-[11px] font-medium text-[#121210]"
          >
            {cap}
          </div>
        ))}
      </div>
    </div>
  );
}
