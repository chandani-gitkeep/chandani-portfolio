"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { TechIcon } from "./TechIcon";

export function TechStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeCategory = skillCategories[activeIndex];

  return (
    <section
      id="stack"
      className="relative py-20 sm:py-28"
      style={{ paddingInline: "var(--pad)" }}
    >
      <div className="mx-auto w-full max-w-[1360px]">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Layer Details + Hairline Skill Rows */}
          <div className="min-w-0 lg:col-span-6">
            <span className="eyebrow-tag">02 / THE STACK</span>

            <h2 className="mt-4 font-display-condensed text-[clamp(2.4rem,5.5vw,4.35rem)] uppercase leading-[0.88] text-[#121210]">
              EVERYTHING{" "}
              <span className="block">
                I{" "}
                <em className="font-serif-cobalt lowercase">
                  stand on
                </em>
              </span>
            </h2>

            {/* Active Layer Header */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mt-8"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display-condensed text-[3.2rem] leading-[0.82] text-[#1d2bff] sm:text-[4rem]">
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
                <div className="mt-6 border-t border-[#121210]/14">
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
                      <span className="font-mono-hud shrink-0 text-[10px] uppercase tracking-[0.06em] text-[#8a867c] group-hover:text-[#121210]">
                        {skill.role}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Layer Switcher Strip */}
            <div
              role="tablist"
              aria-label="Technical stack categories"
              className="mt-7 flex flex-wrap gap-x-3.5 gap-y-2"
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
                    : cat.title.split(" ")[0];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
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

          {/* Right Column: Interactive 7-Tier Architectural Slab Plinth */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="w-full max-w-[440px]">
              {/* Top Keycaps for Active Layer */}
              <div className="mb-3 rounded-[18px] border border-[#121210]/15 bg-[#fbf9f4] p-4 shadow-[inset_0_2px_0_#ffffff,0_8px_0_#d8d2c3,0_20px_35px_-18px_rgba(18,18,16,0.28)]">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono-hud text-[10px] font-medium uppercase tracking-[0.08em] text-[#1d2bff]">
                    ACTIVE · {activeCategory.slabLabel}
                  </span>
                  <span className="font-mono-hud text-[10px] text-[#8a867c]">
                    CLICK SLAB TO SWITCH
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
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

              {/* Stacked Interactive Slabs */}
              <div className="space-y-2">
                {skillCategories.map((cat, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff] ${
                        selected
                          ? "border-[#1d2bff] bg-[#dfe2ff]/70 shadow-[inset_0_1px_0_#ffffff,0_4px_0_#1d2bff]"
                          : "border-[#121210]/15 bg-[#fbf9f4] shadow-[inset_0_1px_0_#ffffff,0_4px_0_#1e1d1a] hover:translate-x-1"
                      }`}
                    >
                      <span
                        className={`font-mono-hud text-[11px] font-semibold tracking-[0.07em] ${
                          selected ? "text-[#1d2bff]" : "text-[#121210]"
                        }`}
                      >
                        {cat.slabLabel}
                      </span>
                      <span className="font-mono-hud text-[10px] text-[#8a867c]">
                        {cat.skills.length} ITEMS
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
