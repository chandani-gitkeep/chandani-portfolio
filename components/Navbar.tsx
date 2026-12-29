"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/profile";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      const triggerY = window.innerHeight * 0.35;
      let current: string = navItems[0].id;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      {/* Desktop Centered Minimalist Monospace HUD */}
      <nav
        aria-label="Primary Navigation"
        className="hidden h-14 items-center justify-center md:flex"
      >
        <ul className="pointer-events-auto flex items-center gap-9 rounded-full border border-[#121210]/10 bg-[#f2eee5]/92 px-5 py-1.5 shadow-[0_6px_20px_-12px_rgba(18,18,16,0.22)] backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`font-mono-hud relative pb-1 text-[11px] font-medium tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff] ${
                    isActive ? "text-[#1d2bff]" : "text-[#121210]/80 hover:text-[#121210]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="hud-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#1d2bff]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Top-Right Frosted Button + Floating Card */}
      <div className="flex justify-end px-5 pt-3.5 md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-hud-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`pointer-events-auto flex h-11 w-11 items-center justify-center rounded-[14px] border bg-[#fbf9f4]/75 text-[#121210] backdrop-blur-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d2bff] ${
            mobileOpen ? "border-2 border-[#1d2bff]" : "border-[#121210]/15"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-hud-menu"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto absolute right-5 top-[4.25rem] w-48 rounded-[18px] border border-[#121210]/15 bg-[#fbf9f4]/90 p-2.5 shadow-xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`font-mono-hud flex h-11 items-center justify-between border-b border-[#121210]/10 px-3 text-[11px] font-medium tracking-[0.12em] last:border-b-0 ${
                        isActive ? "text-[#1d2bff]" : "text-[#121210]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#1d2bff]" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
