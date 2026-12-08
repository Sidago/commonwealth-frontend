"use client";

import Link from "next/link";
import type { MissionPage } from "@/types";

const DEFAULT_TICKER_ITEMS = [
  "Art Belongs to Everyone",
  "Collected to Be Shared",
  "Schools First",
  "Donated to Schools & Nonprofits",
  "Est. 2025",
  "No Agenda. Just Art.",
];

const DEFAULT_VALUE_CARDS = [
  { number: "01", title: "Collect What We Love", description: "We buy work we connect with personally, mostly by American artists, in every medium." },
  { number: "02", title: "Give It Away", description: "Schools and 501(c) nonprofits are first in line. Donated work is meant to be seen every day." },
  { number: "03", title: "Care for the Work", description: "Each piece is documented and looked after until it finds the right home." },
  { number: "04", title: "No Agenda", description: "We have no political ideology and no message to sell. The art speaks for itself.", dark: true },
];

interface Props {
  page: MissionPage;
}

export default function MissionClient({ page }: Props) {
  const bodyParagraphs = page.body
    ? page.body.split(/\n\n+/).filter(Boolean)
    : [];

  const tickerItems = page.tickerItems?.length ? page.tickerItems : DEFAULT_TICKER_ITEMS;
  const valueCards = page.valueCards?.length ? page.valueCards : DEFAULT_VALUE_CARDS;

  const heroBadge = page.heroBadge ?? "Our Mission";
  const heroLine1 = page.heroHeadlinePart1 ?? "Art Belongs";
  const heroLine2 = page.heroHeadlinePart2 ?? "to";
  const heroAccent = page.heroHeadlineAccent ?? "Everyone.";
  const heroSubtitle = page.heroSubtitle ?? "Dana & Ryan Eagle collect fine art and donate it to schools and nonprofits. Our mission is simple: make art accessible to everyone, with no agenda beyond that.";
  const primaryBtnLabel = page.heroPrimaryBtnLabel ?? "Request a Donation";
  const primaryBtnHref = page.heroPrimaryBtnHref ?? "/charities";
  const secondaryBtnLabel = page.heroSecondaryBtnLabel ?? "Browse the Artists";
  const secondaryBtnHref = page.heroSecondaryBtnHref ?? "/artists";

  const heroCardLines = (page.heroCardLabel ?? "Eagle Commonwealth\nPrivate Collection").split("\n");
  const worksCount = page.heroWorksCount ?? "5";
  const placementsCount = page.heroPlacementsCount ?? "0";

  const caseSectionLabel = page.caseSectionLabel ?? "Our Mission";
  const caseTitle = page.caseTitle ?? "Why we collect";
  const blockquote = page.blockquote ?? "We collect to share. Art should be within everyone's reach.";
  const blockquoteAuthor = page.blockquoteAuthor ?? "Dana & Ryan Eagle";

  const correspondence = page.correspondence ?? "We are a private collection, not a gallery and not an institution with a message to push. We hold no political ideology. We believe art makes the rooms people live and learn in a little better, and that everyone deserves to have it.";
  const correspondenceAuthor = page.correspondenceAuthor ?? "Dana & Ryan Eagle";
  const correspondenceYear = page.correspondenceYear ?? "2025";

  return (
    <main>
      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track { animation: ticker 28s linear infinite; }
        .ticker-track:hover { animation-play-state: paused; }
        .hero-outline-word {
          -webkit-text-stroke: 3px #000;
          color: transparent;
        }
        .hero-btn-primary {
          box-shadow: 5px 5px 0 0 #000;
          transition: transform 0.12s ease, box-shadow 0.12s ease;
        }
        .hero-btn-primary:hover {
          transform: translate(5px, 5px);
          box-shadow: 0 0 0 0 #000;
        }
      `}</style>

      {/* ── Hero ── */}
      <section className="bg-[#FFD200] border-b-2 border-black overflow-hidden h-[calc(100dvh-60px)] md:h-[calc(100dvh-72px)] flex items-center">
        <div className="max-w-325 mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-10 items-center w-full py-10">

          {/* Left: 8 cols */}
          <div className="md:col-span-8 z-10">
            {/* Badge */}
            <span className="inline-block bg-black text-[#FFD200] text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1.5 mb-8">
              {heroBadge}
            </span>

            {/* Title */}
            <h1 className="font-black leading-none uppercase mb-8">
              <span className="block text-[3rem] md:text-[6rem] tracking-tight text-black">
                {heroLine1}
              </span>
              <span className="block text-[3rem] md:text-[6rem] tracking-tight text-black">
                {heroLine2}
              </span>
              <span className="hero-outline-word block text-[3rem] md:text-[6rem] tracking-tight">
                {heroAccent}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-[16px] leading-[1.8] text-black/60 max-w-xl mb-10">
              {heroSubtitle}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href={primaryBtnHref}
                className="hero-btn-primary inline-block bg-black text-[#FFD200] px-8 py-4 text-[10px] font-black uppercase tracking-[0.22em] border-2 border-black"
              >
                {primaryBtnLabel}
              </Link>
              <Link
                href={secondaryBtnHref}
                className="inline-block border-2 border-black px-8 py-4 text-[10px] font-black uppercase tracking-[0.22em] text-black hover:bg-black hover:text-[#FFD200] transition-colors duration-150"
              >
                {secondaryBtnLabel}
              </Link>
            </div>
          </div>

          {/* Right: 4 cols — rotated card stack */}
          <div className="hidden md:block md:col-span-4 relative" style={{ height: "min(460px, calc(100dvh - 72px - 80px))" }}>
            {/* Back shadow card */}
            <div className="absolute inset-0 bg-black/10 border-2 border-black -rotate-3" />
            {/* Front white card */}
            <div className="absolute inset-0 bg-white border-2 border-black rotate-2 p-5">
              <div className="w-full h-full border-2 border-black/15 flex flex-col items-center justify-center gap-6 p-8">
                {/* Icon */}
                <MuseumIcon />
                {/* Card label */}
                <div className="flex items-center gap-3">
                  <div className="w-6 h-px bg-black/20" />
                  <p className="text-[7.5px] font-black uppercase tracking-[0.28em] text-black/40 text-center leading-snug">
                    {heroCardLines.map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < heroCardLines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                  <div className="w-6 h-px bg-black/20" />
                </div>
                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 w-full border-t border-black/10 pt-5">
                  <div className="text-center">
                    <p className="text-[1.4rem] font-black text-black leading-none">{worksCount}</p>
                    <p className="text-[7px] font-black uppercase tracking-[0.18em] text-black/40 mt-1">Works</p>
                  </div>
                  <div className="text-center border-l border-black/10">
                    <p className="text-[1.4rem] font-black text-black leading-none">{placementsCount}</p>
                    <p className="text-[7px] font-black uppercase tracking-[0.18em] text-black/40 mt-1">Placements</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── Ticker ── */}
      <div className="bg-[#FFD200] border-b-2 border-black overflow-hidden py-4 cursor-default">
        <div className="flex whitespace-nowrap ticker-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-5 text-[10px] font-black uppercase tracking-[0.25em] text-black shrink-0 px-7"
            >
              {item}
              <span className="inline-block w-1.5 h-1.5 bg-black rounded-full shrink-0" />
            </span>
          ))}
        </div>
      </div>

      {/* ── Case for Access ── */}
      <section className="border-b-2 border-black">
        <div className="max-w-325 mx-auto px-6 md:px-20 py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
            {/* Left */}
            <div className="md:col-span-7 md:border-r-2 md:border-black md:pr-16">
              <p className="text-[10px] font-black uppercase tracking-[0.38em] text-black/38 mb-6">
                {caseSectionLabel}
              </p>
              <h2 className="text-[2rem] md:text-[2.75rem] font-black uppercase tracking-tight leading-none text-black mb-12">
                {caseTitle}
              </h2>
              <div className="space-y-6">
                {bodyParagraphs.length > 0 ? (
                  bodyParagraphs.map((p, i) => (
                    <p key={i} className="text-[16px] leading-[1.82] text-black/65">
                      {p}
                    </p>
                  ))
                ) : (
                  <p className="text-[16px] leading-[1.82] text-black/65">
                    We collect art because we love it, and we give it away
                    so that more people can live with it.
                  </p>
                )}
              </div>
            </div>

            {/* Right */}
            <div className="md:col-span-5 flex flex-col gap-12">
              {/* Blockquote */}
              <div className="relative">
                <div
                  className="text-[9rem] font-black leading-none select-none absolute -top-6 -left-2 pointer-events-none"
                  style={{ color: "rgba(0,0,0,0.055)" }}
                  aria-hidden
                >
                  &ldquo;
                </div>
                <blockquote className="relative pt-4">
                  <p className="text-[1.6rem] md:text-[1.9rem] font-black leading-[1.18] italic text-black mb-6">
                    {blockquote}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-[1.5px] bg-black/25" />
                    <cite className="not-italic text-[10px] font-black uppercase tracking-[0.3em] text-black/38">
                      {blockquoteAuthor}
                    </cite>
                  </div>
                </blockquote>
              </div>

              {/* Why donate box */}
              <div
                className="bg-[#FFD200] border-2 border-black p-8"
                style={{ boxShadow: "5px 5px 0 0 #000" }}
              >
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-black/45 mb-3">
                  Why donate?
                </p>
                <p className="text-[14px] leading-[1.78] text-black/75 mb-7">
                  {page.intro ??
                    "Our mission is simple: collect art we love, then share it with the people who will see it every day."}
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.22em] border-b-2 border-black pb-1 arrow-hover group"
                >
                  Read Our Story
                  <span className="arrow-icon">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Institutional Values ── */}
      <section className="border-b-2 border-black py-24">
        <div className="max-w-325 mx-auto px-6 md:px-20">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.42em] text-black/38 block mb-5">
                What We Believe
              </span>
              <h2 className="text-[2.8rem] md:text-[5.5rem] font-black uppercase leading-none tracking-tight text-black">
                Our
                <br />
                Values
              </h2>
            </div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-black/38 max-w-55 md:text-right leading-[1.9]">
              Four simple commitments behind every work we collect and give away.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {valueCards.map((card) =>
              card.dark ? (
                <div
                  key={card.number}
                  className="relative bg-black border-2 border-black p-8 lg:p-10 flex flex-col justify-between min-h-60 overflow-hidden"
                  style={{ boxShadow: "6px 6px 0 0 rgba(0,0,0,0.9)" }}
                >
                  <span
                    className="absolute bottom-3 right-5 text-[7rem] font-black leading-none select-none pointer-events-none"
                    style={{ color: "rgba(255,210,0,0.08)" }}
                    aria-hidden
                  >
                    {card.number}
                  </span>
                  <span className="text-[10px] font-black tracking-[0.38em] text-[#FFD200]/50 block">
                    {card.number}.
                  </span>
                  <div className="mt-auto pt-6">
                    <h3 className="text-[1.05rem] font-black uppercase tracking-[0.04em] text-[#FFD200] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[13px] leading-[1.75] text-white/55">
                      {card.description}
                    </p>
                  </div>
                </div>
              ) : (
                <ValueCard key={card.number} number={card.number} title={card.title}>
                  {card.description}
                </ValueCard>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── Official Correspondence ── */}
      <section className="py-28 px-6 md:px-20">
        <div className="max-w-190 mx-auto">
          <div
            className="bg-white border-2 border-black p-10 md:p-16 relative"
            style={{ boxShadow: "10px 10px 0 0 #000" }}
          >
            {/* Stamp */}
            <div
              className="absolute top-8 right-8 md:top-10 md:right-10 w-14 h-14 border-[2.5px] border-black rounded-full flex items-center justify-center"
              style={{ opacity: 0.07 }}
              aria-hidden
            >
              <div className="text-center">
                <p className="text-[4.5px] font-black uppercase tracking-[0.08em] leading-snug">
                  Eagle
                </p>
                <p className="text-[4.5px] font-black uppercase tracking-[0.08em] leading-snug">
                  Commonwealth
                </p>
              </div>
            </div>

            <p className="text-[10px] font-black uppercase tracking-[0.38em] text-black/28 mb-8 pb-5 border-b border-black/8">
              A Note From Us
            </p>

            <div
              className="text-[5.5rem] font-black leading-none mb-2 select-none pointer-events-none"
              style={{ color: "rgba(0,0,0,0.07)" }}
              aria-hidden
            >
              &ldquo;
            </div>

            <blockquote className="text-[1.1rem] md:text-[1.32rem] leading-[1.74] text-black/82 italic mb-14">
              {correspondence}
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="text-[1.5rem] md:text-[1.75rem] font-black uppercase tracking-[-0.01em] text-black leading-none mb-3">
                  {correspondenceAuthor}
                </p>
                <div className="w-20 h-[2px] bg-black mb-2.5" />
                <p className="text-[7.5px] font-black uppercase tracking-[0.3em] text-black/32">
                  Eagle Commonwealth
                </p>
              </div>
              <div
                className="bg-[#FFD200] border-2 border-black px-7 py-3.5 text-center shrink-0"
                style={{ boxShadow: "3px 3px 0 0 rgba(0,0,0,0.85)" }}
              >
                <p className="text-[7px] font-black uppercase tracking-[0.28em] text-black/50 mb-0.5">
                  Issued
                </p>
                <p className="text-[14px] font-black text-black tracking-[0.06em]">
                  {correspondenceYear}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ── Value card ────────────────────────────────────────────────────────────────

function ValueCard({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative bg-white border-2 border-black p-8 lg:p-10 flex flex-col justify-between min-h-60 overflow-hidden hover:-translate-y-1 transition-transform duration-200"
      style={{ boxShadow: "6px 6px 0 0 rgba(0,0,0,0.9)" }}
    >
      <span
        className="absolute bottom-2 right-4 text-[6.5rem] font-black leading-none select-none pointer-events-none"
        style={{ color: "rgba(0,0,0,0.04)" }}
        aria-hidden
      >
        {number}
      </span>
      <span className="text-[10px] font-black tracking-[0.38em] text-black/35 block">
        {number}.
      </span>
      <div className="mt-auto pt-6">
        <h3 className="text-[1.05rem] font-black uppercase tracking-[0.04em] text-black mb-3">
          {title}
        </h3>
        <p className="text-[13px] leading-[1.75] text-black/60">{children}</p>
      </div>
    </div>
  );
}

// ── Museum icon ───────────────────────────────────────────────────────────────

function MuseumIcon() {
  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-black/40"
    >
      <path d="M3 22h18" />
      <path d="M6 18V9" />
      <path d="M10 18V9" />
      <path d="M14 18V9" />
      <path d="M18 18V9" />
      <path d="M2 9h20" />
      <path d="M12 3 2 9h20L12 3z" />
    </svg>
  );
}
