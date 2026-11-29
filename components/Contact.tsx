"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { contactContent, personalInfo } from "@/data/profile";
import { WebGLErrorBoundary, useWebGLSupport } from "./WebGLErrorBoundary";

gsap.registerPlugin(ScrollTrigger);

const ContactPedestal3D = dynamic(() => import("./three/ContactPedestal3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#1d2bff] border-t-transparent" />
    </div>
  ),
});

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function StaticContactPedestalFallback() {
  return (
    <div className="relative mx-auto flex flex-col items-center">
      <div className="relative z-10 -mb-10 aspect-[896/1200] w-[230px] sm:w-[290px] lg:w-[320px]">
        <Image
          src={personalInfo.avatar.src}
          alt={personalInfo.avatar.alt}
          fill
          sizes="(max-width: 640px) 230px, (max-width: 1024px) 290px, 320px"
          className="object-contain drop-shadow-[0_18px_28px_rgba(18,18,16,0.16)]"
        />
      </div>
      <div
        aria-hidden="true"
        className="h-16 w-[280px] rounded-[50%] border-[3px] border-[#1d2bff] bg-[#fbf9f4] shadow-[0_14px_0_#d8d2c3,0_26px_45px_-16px_rgba(18,18,16,0.28)] sm:w-[340px]"
      />
    </div>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contactProgressRef = useRef(0);
  const webglSupported = useWebGLSupport();

  const [copied, setCopied] = useState(false);
  const [cmdInput, setCmdInput] = useState("");
  const [termOutput, setTermOutput] = useState<string[]>([
    "$ whoami",
    "chandani chaurasiya · b.tech cse (2025-2029) · lucknow, india",
    "200 OK — open to internships & open-source collaboration",
  ]);
  const [showEmailForm, setShowEmailForm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [handoffNotice, setHandoffNotice] = useState<string | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top bottom",
      end: "center center",
      scrub: true,
      onUpdate: (self) => {
        contactProgressRef.current = self.progress;
      },
    });

    return () => st.kill();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleTerminalCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = cmdInput.trim().toLowerCase();
    if (!cmd) return;
    setCmdInput("");

    if (cmd === "clear") {
      setTermOutput([]);
      return;
    }

    let reply = `unknown command "${cmd}". try: help, email, stack, resume, clear`;
    if (cmd === "help") {
      reply = "commands: help | email | stack | github | resume | clear";
    } else if (cmd === "email") {
      reply = `${personalInfo.email} (click "copy email" or "email me" below)`;
    } else if (cmd === "stack") {
      reply = "java · spring boot · hibernate · mysql · python · js · react/next (learning)";
    } else if (cmd === "github") {
      reply = personalInfo.social.github;
    } else if (cmd === "resume") {
      reply = "opening /Chandani_Chaurasiya_Resume.pdf ...";
      window.open(personalInfo.resume.path, "_blank", "noopener,noreferrer");
    }

    setTermOutput((prev) => [...prev.slice(-4), `$ ${cmd}`, reply]);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHandoffNotice(null);
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const mailSubject = encodeURIComponent(`[Portfolio] Message from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Hi Chandani,\n\n${message.trim()}\n\n---\nFrom: ${name.trim()} (${email.trim()})`
    );
    setHandoffNotice(`Opening your email app addressed to ${personalInfo.email}.`);
    window.location.href = `mailto:${personalInfo.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-[3] flex min-h-[92svh] items-center pt-16 pb-16 sm:pt-20 sm:pb-20"
      style={{ paddingInline: "var(--pad)" }}
    >
      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Headline, Interactive Terminal & Pill Links */}
        <div className="min-w-0 lg:col-span-7">
          <span className="eyebrow-tag">{contactContent.eyebrow}</span>

          <h2 className="mt-4 font-display-condensed text-[clamp(2.3rem,5.4vw,4.35rem)] uppercase leading-[0.88] text-[#121210]">
            {contactContent.headingPrefix}{" "}
            <em className="font-serif-cobalt block lowercase sm:inline">
              {contactContent.headingAccent}
            </em>
          </h2>

          <p className="mt-4 max-w-lg text-[15px] leading-[1.55] text-[#4a4841] sm:text-[16px]">
            {contactContent.description}
          </p>

          {/* Interactive Dark Terminal Window */}
          <div className="mt-7 max-w-[36rem] overflow-hidden rounded-2xl bg-[#121210] text-[#f2eee5] shadow-[0_36px_65px_-30px_rgba(18,18,16,0.58)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5a1f]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a3934]" />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="font-mono-hud inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] text-[#f2eee5] transition hover:border-[#1d2bff] hover:bg-[#1d2bff]/20"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#8ed6aa]" aria-hidden="true" />
                      <span>copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>copy email</span>
                    </>
                  )}
                </button>
                <span className="font-mono-hud text-[10px] text-[#8a867c]">zsh</span>
              </div>
            </div>

            <div className="space-y-1.5 px-4 py-3.5 font-mono-hud text-[11px] leading-relaxed">
              {termOutput.map((line, i) => (
                <p
                  key={`${line}-${i}`}
                  className={
                    line.startsWith("$")
                      ? "text-[#f2eee5]"
                      : line.startsWith("200")
                      ? "text-[#9aa5ff]"
                      : "text-[#8ed6aa]"
                  }
                >
                  {line}
                </p>
              ))}

              <form onSubmit={handleTerminalCommand} className="flex items-center gap-2 pt-1">
                <span className="text-[#ff5a1f]">$</span>
                <input
                  type="text"
                  value={cmdInput}
                  onChange={(e) => setCmdInput(e.target.value)}
                  placeholder='try "help", "email", "stack", or "resume"...'
                  aria-label="Interactive terminal command"
                  className="w-full bg-transparent text-[11px] text-[#f2eee5] placeholder:text-[#524f47] focus:outline-none"
                />
              </form>
            </div>
          </div>

          {/* Architectural Pill Buttons */}
          <div className="mt-6 flex max-w-[40rem] flex-col gap-3 sm:flex-row">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-between gap-2 rounded-full border-[1.5px] border-[#121210] bg-[#fbf9f4] px-4 py-3 text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
            >
              <span className="flex min-w-0 items-center gap-2 whitespace-nowrap font-mono-hud text-[11px] font-semibold uppercase tracking-[0.05em]">
                <SiGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>GITHUB</span>
                <span className="truncate font-normal lowercase text-[#8a867c]">
                  {personalInfo.social.githubHandle}
                </span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-between gap-2 rounded-full border-[1.5px] border-[#121210] bg-[#fbf9f4] px-4 py-3 text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
            >
              <span className="flex min-w-0 items-center gap-2 whitespace-nowrap font-mono-hud text-[11px] font-semibold uppercase tracking-[0.05em]">
                <FaLinkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>LINKEDIN</span>
                <span className="truncate font-normal lowercase text-[#8a867c]">
                  {personalInfo.social.linkedinHandle}
                </span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Secondary Utility Links */}
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <a
              href={personalInfo.social.email}
              className="font-mono-hud inline-flex items-center gap-1.5 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={() => setShowEmailForm((v) => !v)}
              className="font-mono-hud cursor-pointer border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#1d2bff]"
            >
              {showEmailForm ? "Hide Message Form" : "Write a Message"}
            </button>

            <a
              href={personalInfo.resume.path}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
            >
              <span>View Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={personalInfo.resume.path}
              download={personalInfo.resume.downloadFilename}
              className="font-mono-hud inline-flex items-center gap-1 border-b border-[#121210] pb-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121210] transition hover:border-[#1d2bff] hover:text-[#1d2bff]"
            >
              <span>Download Resume</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {showEmailForm && (
            <form
              onSubmit={handleFormSubmit}
              noValidate
              className="paper-card mt-5 max-w-[36rem] space-y-3.5 rounded-[1.2rem] p-5"
            >
              <p className="font-mono-hud text-[10px] leading-relaxed text-[#4a4841]">
                {contactContent.fallbackNotice}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="w-full rounded-lg border border-[#121210]/20 bg-white px-3 py-2 text-sm text-[#121210] focus:border-[#1d2bff] focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-[#ff5a1f]">{errors.name}</p>}
                </div>
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    aria-label="Your email"
                    className="w-full rounded-lg border border-[#121210]/20 bg-white px-3 py-2 text-sm text-[#121210] focus:border-[#1d2bff] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#ff5a1f]">{errors.email}</p>}
                </div>
              </div>
              <div>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message..."
                  aria-label="Your message"
                  className="w-full rounded-lg border border-[#121210]/20 bg-white px-3 py-2 text-sm text-[#121210] focus:border-[#1d2bff] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#ff5a1f]">{errors.message}</p>
                )}
              </div>
              {handoffNotice && (
                <p className="font-mono-hud text-[11px] text-[#1d2bff]">{handoffNotice}</p>
              )}
              <button
                type="submit"
                className="font-mono-hud cursor-pointer rounded-full border-[1.5px] border-[#121210] bg-[#121210] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#f2eee5] transition hover:border-[#1d2bff] hover:bg-[#1d2bff]"
              >
                Open in Email App
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Genuine 3D Circular Pedestal + Character */}
        <div className="min-w-0 lg:col-span-5">
          <div className="hidden h-[82vh] w-[110%] -ml-[5%] lg:block">
            {webglSupported ? (
              <WebGLErrorBoundary fallback={<StaticContactPedestalFallback />}>
                <ContactPedestal3D scrollProgressRef={contactProgressRef} />
              </WebGLErrorBoundary>
            ) : (
              <StaticContactPedestalFallback />
            )}
          </div>
          <div className="lg:hidden">
            <StaticContactPedestalFallback />
          </div>
        </div>
      </div>
    </section>
  );
}
