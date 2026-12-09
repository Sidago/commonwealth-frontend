'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { NewsPost } from '@/types'
import type { ProcessedArticle } from '@/lib/article'
import ArticleBody from '@/components/news/ArticleBody'
import ArticleToc from '@/components/news/ArticleToc'

function catLabel(cat?: string): string {
  const map: Record<string, string> = {
    press: 'Press', Press: 'Press',
    donations: 'Donations', Donations: 'Donations',
    'art-culture': 'Art & Culture',
    'Art & Culture': 'Art & Culture',
    news: 'Art & Culture',
  }
  return map[cat ?? ''] ?? cat ?? 'News'
}

function fmtDateLong(d?: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()
}

const labelStyle = { fontFamily: 'var(--font-jetbrains)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.1em' }

/** Author block: the byline from the article ("By the Eagle Commonwealth Team"), with an initials avatar. */
function AuthorBlock({ byline }: { byline: string }) {
  const name = byline.replace(/^the\s+/i, '').trim()
  const initials = name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

  return (
    <div className="flex items-center gap-4 max-w-200 mb-14">
      <div
        aria-hidden="true"
        className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#1a1c1c] text-[#FFD200]"
        style={{ fontFamily: 'var(--font-sora)', fontWeight: 800, fontSize: '1.125rem' }}
      >
        {initials}
      </div>
      <div>
        <p style={labelStyle} className="text-black/60 mb-1">Written by</p>
        <p style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, fontSize: '1.125rem', lineHeight: 1.2 }}>
          {name}
        </p>
      </div>
    </div>
  )
}

function PostLink({ post, label }: { post: NewsPost; label: string }) {
  return (
    <Link href={`/news/${post.slug}`} className="group block border-2 border-[#1a1c1c] bg-white p-6 news-card h-full">
      <p className="mb-3" style={labelStyle}>{label}</p>
      <p style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, lineHeight: 1.25 }} className="group-hover:underline underline-offset-4">
        {post.title}
      </p>
    </Link>
  )
}

export default function NewsPostClient({
  post,
  article,
  related,
  newer,
  older,
}: {
  post: NewsPost
  article: ProcessedArticle
  related: NewsPost[]
  newer: NewsPost | null
  older: NewsPost | null
}) {
  useEffect(() => {
    document.documentElement.style.setProperty('--page-bg', '#f9f9f9')
    return () => document.documentElement.style.setProperty('--page-bg', '#FFD200')
  }, [])

  const hasBody = article.html.length > 0

  return (
    <main className="max-w-300 mx-auto px-6 md:px-20 py-16">
      <Link
        href="/news"
        className="inline-flex items-center gap-2 mb-12 hover:text-[#705d00] transition-colors"
        style={labelStyle}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="m19 12H5"/><path d="m12 5-7 7 7 7"/>
        </svg>
        Back to News
      </Link>

      {/* Header */}
      <header className="max-w-200 mb-12">
        <span className="bg-[#ffd700] text-[#705e00] px-3 py-1 inline-block mb-6" style={labelStyle}>
          {catLabel(post.category)}
        </span>
        <h1 className="uppercase mb-6 leading-[1.02] break-words"
          style={{ fontFamily: 'var(--font-sora)', fontSize: 'clamp(2rem, 5vw, 3.75rem)', fontWeight: 800 }}>
          {post.title}
        </h1>
        {post.seo?.metaDescription && (
          <p className="mb-8" style={{ fontFamily: 'var(--font-hanken)', fontSize: '1.25rem', lineHeight: 1.55 }}>
            {post.seo.metaDescription}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t-2 border-b-2 border-[#1a1c1c] py-3" style={labelStyle}>
          {post.publishedAt && <time dateTime={post.publishedAt}>{fmtDateLong(post.publishedAt)}</time>}
          {hasBody && (
            <>
              <span aria-hidden="true">·</span>
              <span>{article.readingMinutes} min read</span>
            </>
          )}
        </div>
      </header>

      {article.byline && <AuthorBlock byline={article.byline} />}

      {/* Featured image: keeps its original proportions when dimensions are known */}
      {post.cover?.url && (
        <figure className="mb-14">
          {post.cover.width && post.cover.height ? (
            <Image
              src={post.cover.url}
              alt={post.cover.alternativeText ?? post.title}
              width={post.cover.width}
              height={post.cover.height}
              className="w-full h-auto border-2 border-[#1a1c1c]"
              sizes="(max-width: 1280px) 100vw, 1200px"
              priority
            />
          ) : (
            <div className="relative aspect-video border-2 border-[#1a1c1c] overflow-hidden">
              <Image
                fill
                src={post.cover.url}
                alt={post.cover.alternativeText ?? post.title}
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1200px"
                priority
              />
            </div>
          )}
        </figure>
      )}

      {/* Body + sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px] gap-x-16 items-start">
        <div className="min-w-0 max-w-[46rem]">
          {hasBody ? (
            <>
              <ArticleToc items={article.toc} variant="mobile" />
              <ArticleBody html={article.html} />
            </>
          ) : (
            <p style={{ fontFamily: 'var(--font-hanken)', fontSize: '17px' }} className="opacity-60">
              Full article content available in the published edition.
            </p>
          )}
        </div>

        <aside className="hidden lg:block">
          {article.toc.length > 0 && <ArticleToc items={article.toc} variant="desktop" />}
        </aside>
      </div>

      {/* Footer: navigation, related posts, call to action */}
      <footer className="mt-24 border-t-2 border-[#1a1c1c] pt-12">
        <nav aria-label="Article navigation" className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {older ? <PostLink post={older} label="← Older article" /> : <div />}
          {newer ? <PostLink post={newer} label="Newer article →" /> : <div />}
        </nav>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mb-16">
            <h2 id="related-heading" className="uppercase mb-8"
              style={{ fontFamily: 'var(--font-sora)', fontSize: '1.5rem', fontWeight: 800 }}>
              Related articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.slug} href={`/news/${p.slug}`} className="group block border-2 border-[#1a1c1c] bg-white news-card h-full">
                  {p.cover?.url && (
                    <div className="relative aspect-video border-b-2 border-[#1a1c1c] overflow-hidden">
                      <Image fill src={p.cover.url} alt={p.cover.alternativeText ?? p.title} className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="mb-2" style={labelStyle}>{catLabel(p.category)}</p>
                    <p style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, lineHeight: 1.25 }}>{p.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="border-2 border-[#1a1c1c] bg-[#ffd700] p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="mb-2" style={labelStyle}>For schools &amp; nonprofits</p>
            <p style={{ fontFamily: 'var(--font-sora)', fontWeight: 800, fontSize: '1.5rem', lineHeight: 1.2 }}>
              Does your space need art?
            </p>
          </div>
          <Link href="/charities" className="inline-block bg-[#1a1c1c] text-white px-6 py-3 hover:bg-white hover:text-black transition-colors self-start md:self-auto" style={labelStyle}>
            Request a Donation →
          </Link>
        </section>
      </footer>
    </main>
  )
}
