"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileBadge2, X } from "lucide-react";
import { codingProfiles } from "@/data/codingProfiles";
import { certificates, type CertificateItem } from "@/data/certificates";
import { TechIcon } from "./TechIcon";

export function ProfilesAndCredentials() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="profiles-credentials"
      className="relative py-16 sm:py-24"
      style={{ paddingInline: "var(--pad)" }}
    >
      <div className="mx-auto grid w-full max-w-[1360px] gap-14 lg:grid-cols-12">
        {/* Coding Profiles Column */}
        <div className="min-w-0 lg:col-span-6">
          <span className="eyebrow-tag">04B / CODING PROFILES</span>
          <h2 className="mt-4 font-display-condensed text-[clamp(2rem,4.2vw,3.3rem)] uppercase leading-[0.9] text-[#121210]">
            PRACTICE &amp;{" "}
            <em className="font-serif-cobalt lowercase">profiles</em>
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-[1.55] text-[#4a4841]">
            Public coding accounts where I write projects and practice Data Structures and Algorithms.
          </p>

          <div className="paper-card mt-7 divide-y divide-[#121210]/14 overflow-hidden rounded-[1.2rem]">
            {codingProfiles.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#ff5a1f]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <TechIcon iconKey={profile.iconKey} className="h-5 w-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-[#121210] group-hover:text-[#1d2bff]">
                      {profile.platform}
                    </p>
                    <p className="font-mono-hud truncate text-[10px] text-[#8a867c]">
                      @{profile.username} · {profile.focus}
                    </p>
                  </div>
                </div>
                <span className="font-mono-hud inline-flex shrink-0 items-center gap-1 text-[10px] font-medium uppercase tracking-[0.06em] text-[#121210] group-hover:text-[#1d2bff]">
                  Visit
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Certificates & Hackathons Column */}
        <div className="min-w-0 lg:col-span-6">
          <span className="eyebrow-tag">04C / CREDENTIALS</span>
          <h2 className="mt-4 font-display-condensed text-[clamp(2rem,4.2vw,3.3rem)] uppercase leading-[0.9] text-[#121210]">
            CERTIFICATES &amp;{" "}
            <em className="font-serif-cobalt lowercase">hackathons</em>
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-[1.55] text-[#4a4841]">
            Verified hackathon participations and online assessments from my learning journey.
          </p>

          <div className="paper-card mt-7 divide-y divide-[#121210]/14 overflow-hidden rounded-[1.2rem]">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="font-mono-hud text-[10px] uppercase tracking-[0.06em] text-[#1d2bff]">
                    {cert.category} · {cert.issuer}
                  </p>
                  <h3 className="mt-0.5 text-[15px] font-bold text-[#121210]">
                    {cert.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="font-mono-hud inline-flex shrink-0 cursor-pointer items-center gap-1 self-start border-b border-[#121210] pb-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff] sm:self-auto"
                >
                  <span>Preview</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121210]/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="paper-card relative w-full max-w-xl rounded-[1.4rem] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#121210]/15 text-[#121210] hover:border-[#1d2bff] hover:text-[#1d2bff]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d2bff]">
                {activeCert.category} · {activeCert.issuer}
              </span>

              <h3
                id="cert-modal-title"
                className="mt-2 pr-8 font-display-condensed text-2xl uppercase text-[#121210]"
              >
                {activeCert.title}
              </h3>

              {activeCert.imageSrc ? (
                <div className="relative mt-5 aspect-[16/11] overflow-hidden rounded-xl border border-[#121210]/15">
                  <Image
                    src={activeCert.imageSrc}
                    alt={`${activeCert.title} certificate`}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-contain bg-[#121210]"
                  />
                </div>
              ) : (
                <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#121210]/25 bg-[#f2eee5]/70 px-6 py-9 text-center">
                  <FileBadge2 className="h-9 w-9 text-[#1d2bff]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-[#121210]">
                    Certificate scan not attached yet
                  </p>
                  <p className="mt-1 max-w-sm text-xs text-[#4a4841]">
                    {activeCert.statusNote}. Update <code className="font-mono-hud">data/certificates.ts</code> to attach an image or credential URL.
                  </p>
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#4a4841]">
                {activeCert.summary}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#121210]/12 pt-3 font-mono-hud text-[10px] uppercase text-[#8a867c]">
                <span>Date: {activeCert.issueDate ?? "Editable"}</span>
                {activeCert.credentialUrl && (
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1d2bff] hover:underline"
                  >
                    Verify <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
