'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { ContentPage, TeamMember, ProcessStep } from '@/types'

// ── Fallbacks (used when Strapi data is absent) ───────────────────────────────

const FALLBACK_TEAM: TeamMember[] = [
  {
    name: 'Elias Vant',
    role: 'Chief Archivist',
    bio: 'Directs the macro-strategy of the 2024 acquisition programme.',
    portrait: { id: 1, url: 'https://picsum.photos/seed/team001/600/700', alternativeText: 'Elias Vant' },
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Provenance',
    bio: 'Verifies the authenticity and historical trail of every incoming acquisition.',
    portrait: { id: 2, url: 'https://picsum.photos/seed/team002/600/700', alternativeText: 'Sarah Chen' },
  },
  {
    name: 'Marcus Thorne',
    role: 'Director of Preservation',
    bio: 'Maintains the physical and archival integrity of the collection.',
    portrait: { id: 3, url: 'https://picsum.photos/seed/team003/600/700', alternativeText: 'Marcus Thorne' },
  },
]

const FALLBACK_STEPS: ProcessStep[] = [
  { stepNumber: '01', title: 'Identification', description: 'Rigorous curation. We scour global networks to locate cultural artifacts that define epochs, regardless of medium or origin.', dark: false },
  { stepNumber: '02', title: 'Acquisition', description: 'Securing provenance. We transition cultural assets from precarious private hands into institutional stability.', dark: true },
  { stepNumber: '03', title: 'Preservation', description: 'Immutable storage. Utilising physical climate control and meticulous archival practice to guarantee longevity.', dark: false },
]

// ── Component ─────────────────────────────────────────────────────────────────

interface Props {
  page: ContentPage
}

export default function AboutClient({ page }: Props) {
  const [leadPara, ...bodyParas] = page.body
    ? page.body.split(/\n\n+/).filter(Boolean)
    : ['Eagle Commonwealth was founded to serve art, not own it.']

  const teamMembers = page.teamMembers?.length ? page.teamMembers : FALLBACK_TEAM
  const processSteps = page.processSteps?.length ? page.processSteps : FALLBACK_STEPS

  // Use the first two images from Strapi for the process section cards.
  // images[0] → dark/acquisition card background
  // images[1] → standalone image card
  const acquisitionImage = page.images?.[0]?.url ?? processSteps.find(s => s.dark && s.image)?.image?.url
  const preservationImage = page.images?.[1]?.url ?? processSteps.find(s => !s.dark && s.image)?.image?.url

  // Split process steps: light steps render as text cards, dark step as overlay card
  const lightSteps = processSteps.filter(s => !s.dark)
  const darkStep = processSteps.find(s => s.dark)

  return (
    <main className="max-w-325 mx-auto px-6 md:px-20">

      {/* ── Hero ── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end py-14 md:py-28 border-b-2 border-black">
        <div className="md:col-span-8 flex flex-col gap-4 md:gap-6">
          <p className="text-[10px] font-black uppercase tracking-[0.45em] text-black/40">
            The Archive · About
          </p>
          <h1 className="text-[2rem] sm:text-[2.6rem] md:text-[5rem] font-black uppercase leading-none tracking-tight text-black">
            {page.title ?? 'Preserving the Authority of Design.'}
          </h1>
        </div>
        <div className="md:col-span-4 border-t-2 border-black pt-5">
          <p className="text-[15px] md:text-[16px] leading-[1.8] text-black/60">
            {page.intro ??
              'We are active stewards, continuously identifying, acquiring, and securing cultural artifacts of profound significance for the generations to come.'}
          </p>
        </div>
      </section>

      {/* ── Origin story ── */}
      <section className="py-12 md:py-20 border-b-2 border-black">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-2 pt-1">
            <p className="text-[10px] font-black uppercase tracking-[0.45em] text-black/35 leading-loose">
              Our&nbsp;Story<br />Est.&nbsp;2012
            </p>
          </div>
          <div className="md:col-span-10 space-y-5 md:space-y-6">
            <p className="text-[1.15rem] md:text-[1.45rem] leading-[1.72] text-black font-medium">
              {leadPara}
            </p>
            {bodyParas.map((p, i) => (
              <p key={i} className="text-[15px] md:text-[16px] leading-[1.85] text-black/62">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Process ── */}
      <section className="py-12 md:py-20 border-b-2 border-black">
        <div className="flex items-end justify-between mb-8 md:mb-12 pb-5 border-b-2 border-black">
          <h2 className="text-[2rem] md:text-[3rem] font-black uppercase tracking-[-0.02em] leading-none">
            The Process
          </h2>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-black/35 hidden md:block">
            How We Steward
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 auto-rows-[minmax(260px,auto)] lg:auto-rows-[minmax(300px,auto)]">

          {/* First light step */}
          {lightSteps[0] && (
            <article
              className="lg:col-span-4 bg-white border-2 border-black p-6 md:p-7 flex flex-col justify-between hover:bg-[#FFD200] transition-colors duration-300 group"
              style={{ boxShadow: '4px 4px 0 0 #000' }}
            >
              <div className="flex items-start justify-between">
                <span className="inline-block bg-black text-[#FFD200] text-[10px] font-black uppercase tracking-[0.28em] px-2 py-1">
                  {lightSteps[0].stepNumber}
                </span>
                <span className="text-black/30 group-hover:text-black/50 group-hover:rotate-12 transition-all duration-300">
                  <IconSearch />
                </span>
              </div>
              <div>
                <h3 className="text-[1.4rem] font-black uppercase tracking-[-0.01em] mb-3 text-black">
                  {lightSteps[0].title}
                </h3>
                <p className="text-[14px] leading-[1.75] text-black/60">
                  {lightSteps[0].description}
                </p>
              </div>
            </article>
          )}

          {/* Dark step with image */}
          {darkStep && (
            <article
              className="lg:col-span-8 bg-black border-2 border-black p-6 md:p-7 flex flex-col justify-between relative overflow-hidden group"
              style={{ boxShadow: '4px 4px 0 0 #000' }}
            >
              {acquisitionImage && (
                <Image
                  fill
                  src={acquisitionImage}
                  alt={darkStep.image?.alternativeText ?? 'Archival acquisition'}
                  className="object-cover opacity-35 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 67vw"
                  loading="lazy"
                />
              )}
              <div className="relative z-10 flex items-start justify-between">
                <span className="inline-block bg-[#FFD200] text-black text-[10px] font-black uppercase tracking-[0.28em] px-2 py-1 border border-black/20">
                  {darkStep.stepNumber}
                </span>
                <IconDocument className="text-[#FFD200]/50" />
              </div>
              <div className="relative z-10 w-full md:w-2/3">
                <h3 className="text-[1.4rem] font-black uppercase tracking-[-0.01em] mb-3 text-[#FFD200]">
                  {darkStep.title}
                </h3>
                <p className="text-[14px] leading-[1.75] text-white/55">
                  {darkStep.description}
                </p>
              </div>
            </article>
          )}

          {/* Preservation image card */}
          {preservationImage && (
            <article className="lg:col-span-8 border-2 border-black overflow-hidden min-h-65 lg:min-h-0" style={{ boxShadow: '4px 4px 0 0 #000' }}>
              <div className="relative w-full h-full min-h-65 lg:min-h-0 max-h-125">
                <Image
                  fill
                  src={preservationImage}
                  alt={page.images?.[1]?.alternativeText ?? 'Digital preservation infrastructure'}
                  className="object-cover"
                  style={{ filter: 'grayscale(100%) contrast(1.1)' }}
                  sizes="(max-width: 1024px) 100vw, 67vw"
                  loading="lazy"
                />
              </div>
            </article>
          )}

          {/* Second light step */}
          {lightSteps[1] && (
            <article
              className="lg:col-span-4 bg-white border-2 border-black p-6 md:p-7 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200"
              style={{ boxShadow: '4px 4px 0 0 #000' }}
            >
              <div className="flex items-start justify-between">
                <span className="inline-block bg-black text-[#FFD200] text-[10px] font-black uppercase tracking-[0.28em] px-2 py-1">
                  {lightSteps[1].stepNumber}
                </span>
                <IconArchive />
              </div>
              <div>
                <h3 className="text-[1.4rem] font-black uppercase tracking-[-0.01em] mb-3 text-black">
                  {lightSteps[1].title}
                </h3>
                <p className="text-[14px] leading-[1.75] text-black/60">
                  {lightSteps[1].description}
                </p>
              </div>
            </article>
          )}

        </div>
      </section>

      {/* ── The Stewards ── */}
      <section className="py-12 md:py-20 pb-16 md:pb-28">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 md:gap-4 mb-8 md:mb-12 border-t-2 border-black pt-8">
          <h2 className="text-[2rem] md:text-[3rem] font-black uppercase tracking-[-0.02em] leading-none">
            The Stewards
          </h2>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-black/35 hidden md:block">
            Guardians of the 2024 Collection
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {teamMembers.map((member) => (
            <div key={member.name} className="flex flex-col gap-3 md:gap-4">
              <div className="relative border-2 border-black p-1 md:p-1.5 bg-white aspect-3/4 overflow-hidden" style={{ boxShadow: '4px 4px 0 0 #000' }}>
                {member.portrait?.url ? (
                  <Image
                    fill
                    src={member.portrait.url}
                    alt={member.portrait.alternativeText ?? `Portrait of ${member.name}`}
                    className="object-cover"
                    style={{ filter: 'grayscale(100%) contrast(1.2)' }}
                    sizes="(max-width: 640px) 50vw, 25vw"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-black/5 flex items-center justify-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black/20">No Image</span>
                  </div>
                )}
              </div>
              <div>
                <h4 className="text-[0.85rem] md:text-[1rem] font-black uppercase tracking-[-0.01em] text-black leading-tight">
                  {member.name}
                </h4>
                <p className="text-[7px] md:text-[7.5px] font-black uppercase tracking-[0.28em] text-black/45 mb-1.5 md:mb-2 mt-0.5">
                  {member.role}
                </p>
                {member.bio && (
                  <p className="text-[12px] md:text-[13px] leading-[1.7] text-black/55">
                    {member.bio}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3 md:gap-4">
            <Link
              href="/charities"
              className="border-2 border-black bg-[#FFD200] p-6 flex flex-col items-center justify-center text-center aspect-3/4 md:aspect-3/4 hover:bg-black hover:text-[#FFD200] transition-colors duration-300 group"
              style={{ boxShadow: '4px 4px 0 0 #000' }}
            >
              <div className="w-12 h-12 border-2 border-current flex items-center justify-center mb-4 group-hover:bg-[#FFD200] group-hover:border-[#FFD200] transition-colors duration-300">
                <IconGroupAdd className="text-current" />
              </div>
              <h4 className="text-[0.95rem] font-black uppercase tracking-[-0.01em] mb-2 leading-tight">
                Become a Steward
              </h4>
              <p className="text-[7.5px] font-black uppercase tracking-[0.22em] opacity-60">
                Open Positions for 2025
              </p>
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}

// ── Icons ─────────────────────────────────────────────────────────────────────

function IconSearch() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  )
}

function IconDocument({ className }: { className?: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  )
}

function IconArchive() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black/30">
      <polyline points="21 8 21 21 3 21 3 8" />
      <rect x="1" y="3" width="22" height="5" />
      <line x1="10" y1="12" x2="14" y2="12" />
    </svg>
  )
}

function IconGroupAdd({ className }: { className?: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="22" y1="11" x2="16" y2="11" />
    </svg>
  )
}
