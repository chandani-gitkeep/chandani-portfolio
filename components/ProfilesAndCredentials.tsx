"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  ExternalLink,
  FileBadge2,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { codingProfiles } from "@/data/codingProfiles";
import { certificates, type CertificateItem } from "@/data/certificates";
import { TechIcon } from "./TechIcon";

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export function ProfilesAndCredentials() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const modalCardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const closeModal = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setActiveCert(null);
    setZoom(1);
    setIsExpanded(false);
  };

  const openCertModal = (cert: CertificateItem) => {
    setZoom(1);
    setIsExpanded(false);
    setActiveCert(cert);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, []);

  const handleToggleFullscreen = async () => {
    const next = !isExpanded;
    setIsExpanded(next);
    const el = modalCardRef.current;
    if (!el) return;
    try {
      if (next && !document.fullscreenElement && el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (!next && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fall back cleanly to expanded viewport modal mode when Fullscreen API is unavailable
    }
  };

  const handleZoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const handleZoomReset = () => setZoom(1);

  return (
    <section
      id="profiles-credentials"
      className="relative scroll-mt-20 py-14 sm:py-20"
      style={{ paddingInline: "var(--pad)" }}
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] gap-10 lg:grid-cols-12">
        {/* Compact Coding Profiles Column */}
        <div data-safe-zone className="min-w-0 lg:col-span-6">
          <span className="eyebrow-tag">04B / CODING PROFILES</span>
          <h2 className="mt-3 font-display-condensed text-[clamp(1.9rem,3.6vw,2.8rem)] uppercase leading-[0.9] text-[#121210]">
            PRACTICE &amp;{" "}
            <em className="font-serif-cobalt lowercase">profiles</em>
          </h2>

          <div className="paper-card mt-5 divide-y divide-[#121210]/14 overflow-hidden rounded-[1.2rem]">
            {codingProfiles.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#ff5a1f]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <TechIcon iconKey={profile.iconKey} className="h-4.5 w-4.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-[#121210] group-hover:text-[#1d2bff]">
                      {profile.platform}
                    </p>
                    <p className="font-mono-hud truncate text-[10px] text-[#8a867c]">
                      @{profile.username}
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

        {/* Compact Certificates & Hackathons Column */}
        <div data-safe-zone className="min-w-0 lg:col-span-6">
          <span className="eyebrow-tag">04C / CREDENTIALS</span>
          <h2 className="mt-3 font-display-condensed text-[clamp(1.9rem,3.6vw,2.8rem)] uppercase leading-[0.9] text-[#121210]">
            CERTIFICATES &amp;{" "}
            <em className="font-serif-cobalt lowercase">hackathons</em>
          </h2>

          <div className="paper-card mt-5 divide-y divide-[#121210]/14 overflow-hidden rounded-[1.2rem]">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-mono-hud text-[9px] font-medium uppercase tracking-[0.06em] text-[#1d2bff]">
                      {cert.category}
                    </span>
                    <span className="text-[#8a867c]" aria-hidden="true">·</span>
                    <span className="font-mono-hud text-[9px] uppercase tracking-[0.05em] text-[#4a4841]">
                      {cert.issuer}
                    </span>
                    {cert.issueDate && (
                      <>
                        <span className="text-[#8a867c]" aria-hidden="true">·</span>
                        <span className="font-mono-hud text-[9px] uppercase tracking-[0.05em] text-[#8a867c]">
                          {cert.issueDate}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-0.5 text-[14px] font-bold text-[#121210]">
                    {cert.title}
                  </h3>

                  {cert.credentialId && (
                    <p className="font-mono-hud mt-0.5 truncate text-[9px] text-[#8a867c]">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-3 self-start sm:self-auto">
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-hud inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.06em] text-[#1d2bff] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff]"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openCertModal(cert)}
                    className="font-mono-hud inline-flex cursor-pointer items-center gap-1 border-b border-[#121210] pb-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff]"
                  >
                    <span>Preview</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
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
            onClick={closeModal}
            className={`fixed inset-0 z-50 flex items-center justify-center bg-[#121210]/70 backdrop-blur-sm ${
              isExpanded ? "p-2 sm:p-4" : "p-3 sm:p-6"
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              ref={modalCardRef}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className={`paper-card relative flex flex-col overflow-hidden transition-all ${
                isExpanded
                  ? "h-[96vh] w-full max-w-[96vw] rounded-[1.25rem] p-4 sm:p-6"
                  : "max-h-[92vh] w-full max-w-3xl rounded-[1.4rem] p-5 sm:p-7"
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 pr-1">
                <div className="min-w-0">
                  <span className="font-mono-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d2bff]">
                    {activeCert.category} · {activeCert.issuer}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="mt-1.5 font-display-condensed text-2xl uppercase leading-tight text-[#121210] sm:text-[1.75rem]"
                  >
                    {activeCert.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#121210]/15 bg-[#fbf9f4] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Toolbar (when certificate media is attached) */}
              {activeCert.previewImageSrc && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#121210]/12 bg-[#f2eee5]/80 px-3 py-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleZoomOut}
                      disabled={zoom <= MIN_ZOOM}
                      aria-label="Zoom out certificate"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#121210]/15 bg-[#fbf9f4] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono-hud min-w-[46px] text-center text-[11px] font-medium text-[#121210]">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={handleZoomIn}
                      disabled={zoom >= MAX_ZOOM}
                      aria-label="Zoom in certificate"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#121210]/15 bg-[#fbf9f4] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleZoomReset}
                      aria-label="Reset zoom"
                      className="font-mono-hud inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[#121210]/15 bg-[#fbf9f4] px-2 text-[10px] uppercase tracking-[0.05em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleFullscreen}
                      aria-label={isExpanded ? "Exit full screen" : "Enter full screen"}
                      className="font-mono-hud inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#121210]/15 bg-[#fbf9f4] px-2.5 text-[10px] font-medium uppercase tracking-[0.06em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                    >
                      {isExpanded ? (
                        <>
                          <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Exit Full</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Full Screen</span>
                        </>
                      )}
                    </button>

                    {activeCert.fileType === "pdf" && activeCert.fileSrc && (
                      <a
                        href={activeCert.fileSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-hud inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#121210]/15 bg-[#fbf9f4] px-2.5 text-[10px] font-medium uppercase tracking-[0.06em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open PDF</span>
                      </a>
                    )}

                    {activeCert.fileSrc && (
                      <a
                        href={activeCert.fileSrc}
                        download={activeCert.downloadFilename ?? true}
                        className="font-mono-hud inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#121210] bg-[#121210] px-3 text-[10px] font-medium uppercase tracking-[0.06em] text-[#fbf9f4] transition hover:border-[#1d2bff] hover:bg-[#1d2bff]"
                      >
                        <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Preview Stage */}
              <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
                {activeCert.previewImageSrc ? (
                  <div className="overflow-auto rounded-xl border border-[#121210]/15 bg-[#121210]/5 p-2 sm:p-3">
                    <div
                      className="mx-auto flex justify-center"
                      style={{
                        width: `${Math.round(zoom * 100)}%`,
                        minWidth: "100%",
                      }}
                    >
                      {/* Native img ensures immediate lossless zoom scaling without Fixed Image fill clipping */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeCert.previewImageSrc}
                        alt={`${activeCert.title} certificate preview`}
                        className={`h-auto w-full rounded-lg border border-[#121210]/10 bg-white object-contain shadow-sm ${
                          isExpanded ? "max-h-[70vh]" : "max-h-[48vh]"
                        }`}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#121210]/25 bg-[#f2eee5]/70 px-6 py-9 text-center">
                    <FileBadge2 className="h-9 w-9 text-[#1d2bff]" aria-hidden="true" />
                    <p className="mt-3 text-sm font-semibold text-[#121210]">
                      Original Certificate File Pending Upload
                    </p>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#4a4841]">
                      {activeCert.statusNote}
                    </p>
                    {activeCert.requiredUploadLabel && (
                      <p className="font-mono-hud mt-2.5 rounded-lg border border-[#121210]/12 bg-[#fbf9f4] px-3 py-1.5 text-[10px] text-[#121210]">
                        Required file: {activeCert.requiredUploadLabel}
                      </p>
                    )}
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#4a4841]">
                  {activeCert.summary}
                </p>
              </div>

              {/* Footer Metadata & Official Credential Verification */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#121210]/12 pt-3 font-mono-hud text-[10px] uppercase text-[#4a4841]">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span>Date: {activeCert.issueDate ?? "Pending upload"}</span>
                  {activeCert.credentialId && (
                    <span className="text-[#8a867c]">
                      Credential ID: {activeCert.credentialId}
                    </span>
                  )}
                </div>

                {activeCert.credentialUrl ? (
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#1d2bff] hover:underline"
                  >
                    <span>Verify Official Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-[#8a867c]">Verification link unavailable</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
