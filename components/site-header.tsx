"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { identity } from "@/lib/identity";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (menuOpen) {
      menuPanelRef.current?.querySelector<HTMLElement>("a")?.focus();

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setMenuOpen(false);
          menuButtonRef.current?.focus({ preventScroll: true });
        }
      };

      window.addEventListener("keydown", handleEscape);
      return () => window.removeEventListener("keydown", handleEscape);
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#242035] bg-[#08070D]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label={`${identity.name} portfolio home`}
          onClick={closeMenu}
          className="group flex min-w-0 items-center gap-3"
        >
          <Image
            src="/images/profile/oluwashina-headshot.jpg"
            alt="Oluwashina Olamoyegun"
            width={36}
            height={36}
            sizes="36px"
            className="h-9 w-9 shrink-0 rounded-full border border-[#A855F7]/70 object-cover object-center transition-shadow duration-200 group-hover:shadow-[0_0_22px_rgba(168,85,247,0.35)]"
          />
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-[10px] font-semibold tracking-[0.08em] text-[#F5F2FA] sm:text-xs">
              {identity.name}
            </span>
            <span className="font-mono text-[8px] tracking-[0.14em] text-[#C4A7FF] sm:text-[9px]">
              {identity.alias}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 text-sm text-[#AAA2B8] md:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={`/${item.href}`}
              className="transition-colors hover:text-[#C4A7FF]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="border-b border-[#A855F7] pb-1 text-[#F5F2FA] transition-colors hover:text-[#C4A7FF]"
          >
            Let&apos;s connect
          </Link>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center border border-[#242035] text-[#F5F2FA] transition-colors hover:border-[#A855F7] hover:text-[#C4A7FF] md:hidden"
        >
          {menuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-5 w-5"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-5 w-5"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      <div
        ref={menuPanelRef}
        id="mobile-navigation"
        hidden={!menuOpen}
        className="border-t border-[#242035] bg-[#12101D] px-5 py-4 md:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-7xl flex-col"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={`/${item.href}`}
              onClick={closeMenu}
              className="border-b border-[#242035] py-4 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
