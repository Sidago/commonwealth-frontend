"use client";

import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Artwork, Artist, FilterState, Partner } from "@/types";
import { artworkAlt } from "@/lib/seo";

/* ── Constants ──────────────────────────────────────────── */

const CARD_WIDTH = 240;
const CARD_GAP = 24;
const CARD_STEP = CARD_WIDTH + CARD_GAP;

const BG_START = "#FFD200"; // gallery yellow
const BG_END = "#F596AF"; // blush pink for end section

const CARD_COLORS = [
  "#C4A86B",
  "#A89058",
  "#D4B870",
  "#B89858",
  "#9A7E45",
  "#DEAD68",
  "#C8A058",
  "#AA8840",
  "#D8B060",
  "#B09050",
  "#C8A260",
  "#B08848",
];

const STATUS_CONFIG = {
  available: { label: "Available · Private Collection", color: "#FFD200" },
  "private-collection": { label: "Available · Private Collection", color: "#FFD200" },
  donated: { label: "Donated", color: "#7ED8A8" },
  sold: { label: "Sold", color: "#CCCCCC" },
} as const;

const EXPLORE_LINKS = [
  { label: "Browse the full collection", href: "/" },
  { label: "Read about our charities", href: "/charities" },
  { label: "Learn about Commonwealth", href: "/about" },
  { label: "Our lattest news", href: "/news" },
];

const EMPTY_FILTERS: FilterState = {
  medium: "",
  type: "",
  artist: "",
  collectionStatus: "",
  search: "",
};

/* ── Color helpers ──────────────────────────────────────── */

function hexToRgb(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function lerpColor(from: string, to: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(from);
  const [r2, g2, b2] = hexToRgb(to);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r},${g},${b})`;
}

/* ── Types ──────────────────────────────────────────────── */

interface Props {
  artworks: Artwork[];
  mediums: string[];
  types: string[];
  artists: Artist[];
  partners: Partner[];
  heroTitle?: string;
  heroSubtitle?: string;
}

/* ── Component ──────────────────────────────────────────── */

export default function HomePageClient({
  artworks,
  mediums,
  types,
  artists,
  partners,
  heroTitle = "Collected to Be Shared",
  heroSubtitle = "The private collection of Dana & Ryan Eagle, built to be given away. Browse the works below. Pieces marked Available can be donated to schools and nonprofits that want them.",
}: Props) {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  /* Filtering */
  const filtered = useMemo(() => {
    return artworks.filter((a) => {
      if (filters.medium && a.medium !== filters.medium) return false;
      if (filters.type && a.type !== filters.type) return false;
      if (filters.artist && a.artist.name !== filters.artist) return false;
      if (filters.collectionStatus && a.collectionStatus !== filters.collectionStatus) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.artist.name.toLowerCase().includes(q) ||
          a.medium.toLowerCase().includes(q) ||
          a.type.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [artworks, filters]);

  const setFilter = (key: keyof FilterState, value: string) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const clearFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    scrollRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, []);

  const hasActiveFilters = Object.values(filters).some((v) => v !== "");

  /* Convert vertical wheel → horizontal scroll */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (e.deltaX !== 0) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  /* Track scroll → update progress + smoothly shift page background colour.
     RAF-throttled so state + DOM writes happen at most once per frame (~16 ms). */
  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = scrollRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      const progress = max > 0 ? el.scrollLeft / max : 0;
      setScrollProgress(progress);
      // Blend across the full scroll range so the colour shifts gradually from start to end.
      const t = Math.max(0, Math.min(1, progress));
      document.documentElement.style.setProperty(
        "--page-bg",
        lerpColor(BG_START, BG_END, t),
      );
    });
  }, []);

  /* Reset background on mount; cancel any pending RAF and reset on unmount */
  useEffect(() => {
    document.documentElement.style.setProperty("--page-bg", BG_START);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.documentElement.style.setProperty("--page-bg", BG_START);
    };
  }, []);

  /* Arrow buttons */
  const scrollBy = useCallback((dir: "prev" | "next") => {
    scrollRef.current?.scrollBy({
      left: dir === "next" ? CARD_STEP : -CARD_STEP,
      behavior: "smooth",
    });
  }, []);

  const atStart = scrollProgress <= 0.001;
  const atEnd = scrollProgress >= 0.999;

  return (
    <>
      {/* ── Horizontal scroll container ── */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 min-h-0 overflow-visible md:overflow-x-auto md:overflow-y-hidden no-scrollbar">
        <div className="flex flex-col md:flex-row h-full w-full md:w-max gap-8 md:gap-18 px-6 md:px-20 py-8">
          {/* ── Hero section ── */}
          <section
            className="flex-none w-full md:w-180 flex flex-col justify-center gap-8 md:gap-4 md:min-h-[calc(100dvh-152px)]">
            <div className="flex flex-col gap-2">
              <h1
                className="font-semibold tracking-wide leading-[1.02] max-w-xl"
                style={{
                  fontSize: "clamp(2.2rem, 4.2vw, 4.7rem)",
                  lineHeight: "1.02",
                  wordBreak: "break-word",
                }}>
                {heroTitle}
              </h1>
              <p className="text-[16px] leading-relaxed font-medium text-black/70 max-w-lg">
                {heroSubtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {/* Search */}
              <div className="flex items-center max-w-md mt-2 gap-2.5 border-2 border-black px-3 py-2 focus-within:bg-black/[0.05] transition-colors">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-40 shrink-0">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  placeholder="Search title, artist, medium…"
                  value={filters.search}
                  onChange={(e) => setFilter("search", e.target.value)}
                  className="flex-1 bg-transparent text-[12px] font-medium placeholder-black/40 focus:outline-none"
                />
                {filters.search && (
                  <button
                    onClick={() => setFilter("search", "")}
                    className="opacity-40 hover:opacity-100 transition-opacity shrink-0">
                    <svg
                      width="12"
                      height="12"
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
                )}
              </div>

              {/* Medium filter */}
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-black uppercase tracking-[0.32em] text-black/40">
                  Medium
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <Pill
                    label="All"
                    active={!filters.medium}
                    onClick={() => setFilter("medium", "")}
                  />
                  {mediums.map((m) => (
                    <Pill
                      key={m}
                      label={m}
                      active={filters.medium === m}
                      onClick={() => setFilter("medium", m)}
                    />
                  ))}
                </div>
              </div>

              {/* Status filter */}
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-black uppercase tracking-[0.32em] text-black/40">
                  Status
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <Pill
                    label="All"
                    active={!filters.collectionStatus}
                    onClick={() => setFilter("collectionStatus", "")}
                  />
                  <StatusPill
                    label="Available"
                    dot="#FFD200"
                    active={filters.collectionStatus === "available"}
                    onClick={() => setFilter("collectionStatus", "available")}
                  />
                  <StatusPill
                    label="Donated"
                    dot="#7ED8A8"
                    active={filters.collectionStatus === "donated"}
                    onClick={() => setFilter("collectionStatus", "donated")}
                  />
                  <StatusPill
                    label="Sold"
                    dot="#BDBDBD"
                    active={filters.collectionStatus === "sold"}
                    onClick={() => setFilter("collectionStatus", "sold")}
                  />
                </div>
              </div>

              {/* Results */}
              {hasActiveFilters && (
                <div className="flex items-center justify-between pt-2 border-t border-black/15">
                  <p className="text-[11px] font-bold">
                    <span className="inline-block bg-black text-[#FFD200] text-[10px] font-black px-2 py-0.5 mr-2 leading-snug">
                      {filtered.length}
                    </span>
                    {filtered.length === 1 ? "work" : "works"} found
                  </p>
                  <button
                    onClick={clearFilters}
                    className="text-[10px] font-black uppercase tracking-[0.18em] opacity-50 hover:opacity-100 transition-opacity">
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {/* Explore more links */}
            <div className="flex flex-col gap-3 font-bold text-[15px]">
              <Link
                className="flex items-center gap-2 arrow-hover"
                href="/artists">
                <span className="arrow-icon">
                  <IconArrow />
                </span>
                <span>Meet the Artists</span>
              </Link>
              <Link
                className="flex items-center gap-2 arrow-hover"
                href="/mission">
                <span className="arrow-icon">
                  <IconArrow />
                </span>
                <span>Our Mission</span>
              </Link>
            </div>
          </section>

          {/* ── Artwork cards ── */}
          {filtered.length === 0 ? (
            <div className="flex items-center justify-center w-full md:w-[60vw]">
              <p className="text-xl font-semibold text-center">
                No works found.{" "}
                <button
                  onClick={clearFilters}
                  className="underline underline-offset-2">
                  Clear filters
                </button>
              </p>
            </div>
          ) : (
            filtered.map((artwork, i) => {
              const status = STATUS_CONFIG[artwork.collectionStatus] ?? STATUS_CONFIG.available;
              const bg = CARD_COLORS[i % CARD_COLORS.length];
              const href = artwork.slug ? `/artwork/${artwork.slug}` : null;
              const card = (
                <article
                  className="w-full md:min-w-70 md:flex-none rounded-2xl relative overflow-hidden group cursor-pointer h-[72dvh] md:h-[70vh]"
                  style={{ backgroundColor: bg }}>
                  <Image
                    fill
                    alt={artworkAlt(artwork, artwork.images?.[0])}
                    src={artwork.imageUrl}
                    className="object-cover mix-blend-multiply opacity-80 transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 700px) 100vw, 280px"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 card-gradient" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                    <p
                      className="text-xs font-semibold uppercase tracking-widest mb-2"
                      style={{ color: status.color }}>
                      {status.label}
                    </p>
                    <h3 className="text-3xl font-bold mb-2 leading-tight">
                      {artwork.title}
                    </h3>
                    <p className="text-xs mb-0.5 opacity-100 uppercase tracking-widest font-semibold">
                      {artwork.artist.name}
                    </p>
                    <p className="text-xs mb-6 opacity-80">
                      {artwork.medium}
                      {artwork.year ? `, ${artwork.year}` : ""}
                    </p>
                    <div className="flex items-center gap-3 font-bold text-base">
                      <span>View work</span>
                      <IconArrow />
                    </div>
                  </div>
                </article>
              );
              return href ? (
                <Link
                  key={artwork.id}
                  href={href}
                  className="block w-full md:flex-none md:w-60 md:self-center">
                  {card}
                </Link>
              ) : (
                <div key={artwork.id} className="w-full md:flex-none md:w-60 md:self-center">{card}</div>
              );
            })
          )}

          {/* ── End section — "Explore more" ── */}
          <section
            className="w-full md:w-fit md:flex-none md:min-w-[70vw] flex flex-col justify-between px-6 py-10 md:pb-25 md:pt-10 md:px-16">
            {/* Explore more links */}
            <div>
              <h2 className="text-5xl font-semibold mb-8 tracking-tight">
                Explore more:
              </h2>
              <div className="flex flex-col gap-4">
                {EXPLORE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 font-bold text-xl arrow-hover">
                    <span className="arrow-icon">
                      <IconArrow />
                    </span>
                    <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Partners */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-5 opacity-80">
                Our main charity partners:
              </p>
              <div className="flex flex-wrap gap-x-10 gap-y-4 items-center">
                {partners.map((p) => (
                  <a
                    key={p.id}
                    href={p.url ?? "#"}
                    className="font-bold text-2xl tracking-tight hover:opacity-80 transition-opacity">
                    {p.logoUrl ? (
                      <Image
                        src={p.logoUrl}
                        alt={p.name}
                        width={120}
                        height={32}
                        className="h-8 w-auto object-contain"
                        loading="lazy"
                      />
                    ) : (
                      p.name
                    )}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ── Scroll progress indicator (desktop only) ── */}
      <div className="hidden md:block fixed bottom-5 right-5 pointer-events-none z-40">
        <div className="flex items-center gap-3 bg-(--page-bg)/90 px-4 py-2.5 rounded-xl text-sm font-bold">
          <span className="text-[11px] uppercase tracking-widest">
            Scroll for more
          </span>
          <div className="flex items-center gap-2">
            <button
              className="pointer-events-auto hover:scale-110 transition-transform disabled:opacity-25"
              onClick={() => scrollBy("prev")}
              disabled={atStart}
              aria-label="Scroll left">
              <IconChevronLeft />
            </button>
            <div className="w-32 h-[3px] bg-black/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-black rounded-full transition-all duration-150 ease-out"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
            <button
              className="pointer-events-auto hover:scale-110 transition-transform disabled:opacity-25"
              onClick={() => scrollBy("next")}
              disabled={atEnd}
              aria-label="Scroll right">
              <IconChevronRight />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Sub-components ─────────────────────────────────────── */

function Pill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-[11px] font-semibold uppercase tracking-wide border-2 border-black transition-colors ${
        active ? "bg-black text-[#FFD200]" : "hover:bg-black/10"
      }`}>
      {label}
    </button>
  );
}

function StatusPill({
  label,
  dot,
  active,
  onClick,
}: {
  label: string;
  dot: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide border-2 border-black transition-colors ${
        active ? "bg-black text-[#FFD200]" : "hover:bg-black/10"
      }`}>
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: dot }}
      />
      {label}
    </button>
  );
}

function IconArrow() {
  return (
    <svg
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
      width="20">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function IconChevronLeft() {
  return (
    <svg
      fill="none"
      height="16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      viewBox="0 0 24 24"
      width="16">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg
      fill="none"
      height="16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      viewBox="0 0 24 24"
      width="16">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
