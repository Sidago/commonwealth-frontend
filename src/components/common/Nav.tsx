"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationLink } from "@/types";

const FALLBACK_links: NavigationLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Mission", href: "/mission" },
  { label: "Charities", href: "/charities" },
  { label: "Artists", href: "/artists" },
  { label: "News", href: "/news" },
];

function SearchIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

export default function Nav({ navLinks }: { navLinks?: NavigationLink[] }) {
  const links = navLinks?.length ? navLinks : FALLBACK_links;
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();

  // Hide on scroll-down, reveal on scroll-up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false);
      } else if (y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* ── Fixed header bar ── */}
      <header
        className="fixed top-0 inset-x-0 z-50"
        style={{
          backgroundColor: "var(--page-bg, #FFD200)",
          transform: hidden ? "translateY(-100%)" : "translateY(0)",
          transition: "transform 0.32s cubic-bezier(0.4, 0, 0.2, 1)",
        }}>
        {/* Desktop nav */}
        <nav className="hidden md:flex w-full px-20 py-7 items-center">
          <div className="flex items-center gap-10">
            {links.map((link) => {
              const isActive =
                link.href !== "/" && pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-[14px] uppercase tracking-[0.2em] font-semibold${isActive ? " nav-link-active" : ""}`}>
                  {link.label}
                </Link>
              );
            })}
            <button
              aria-label="Search"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("app:open-search"))
              }
              className="text-black hover:opacity-70 transition-opacity flex items-center gap-2">
              <SearchIcon />
              <span
                className="hidden lg:block text-[12px] border border-black/70 px-2 py-1 leading-none tracking-widest"
                style={{ fontFamily: "monospace" }}>
                ⌘K
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile top bar */}
        <nav className="md:hidden w-full px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex flex-col gap-1.5">
              <span className="block w-5.5 h-[1.5px] bg-black" />
              <span className="block w-5.5 h-[1.5px] bg-black" />
              <span className="block w-5.5 h-[1.5px] bg-black" />
            </button>
            <button
              aria-label="Search"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("app:open-search"))
              }
              className="text-black hover:opacity-60 transition-opacity">
              <SearchIcon size={19} />
            </button>
          </div>
          <Link
            href="/"
            className="text-[11px] font-black uppercase tracking-[0.06em] leading-snug bg-black text-[#FFD200] px-3 py-2 text-right"
            style={{ fontFamily: "IBM Plex Sans, sans-serif" }}>
            Eagle
            <br />
            Commonwealth
          </Link>
        </nav>
      </header>

      {/* ── Corner logo — fixed, independent of the nav bar (desktop only) ── */}
      <Link
        href="/"
        aria-label="Eagle Commonwealth — Home"
        className="hidden md:flex fixed top-7 right-7 z-51 flex-col justify-center bg-black text-white pe-2 py-2 w-24 h-22 select-none text-right overflow-hidden"
        style={{
          fontFamily: '"IBM Plex Sans", sans-serif',
          transform: hidden ? "translateY(-150%)" : "translateY(0)",
          transition:
            "transform 0.32s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.85)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "#000000")
        }>
        <span className="text-[#FFD200] font-semibold uppercase leading-none text-[1.1rem] tracking-tight">
          Eagle
        </span>
        <span className="font-black uppercase leading-none text-[0.6rem] tracking-tight mt-1">
          Commonwealth
        </span>
        <span className="mt-1.25 text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-white/40">
          Gallery
        </span>
      </Link>

      {/* ── Height spacer so content isn't hidden under fixed header ── */}
      <div className="h-15 md:h-18" aria-hidden />

      {/* ── Mobile full-screen menu overlay ── */}
      <div
        className={`fixed inset-0 z-60 bg-[#FFD200] flex flex-col transition-opacity duration-200 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}>
        {/* Top bar inside menu */}
        <div className="px-6 py-5 flex items-center gap-5">
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="hover:opacity-60 transition-opacity">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
          <button
            aria-label="Search"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("app:open-search"))
            }
            className="text-black hover:opacity-60 transition-opacity">
            <SearchIcon size={19} />
          </button>
        </div>

        {/* Menu content */}
        <div className="flex-1 overflow-y-auto px-6 pt-4 pb-10">
          <h2 className="text-[2.6rem] font-bold leading-none mb-5">Menu</h2>
          <div className="border-t-2 border-black" />
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-black/15">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-[1.1rem] text-[1.9rem] font-medium leading-none">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t-2 border-black" />
        </div>
      </div>
    </>
  );
}
