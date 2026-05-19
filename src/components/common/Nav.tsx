import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Mission', href: '/mission' },
  { label: 'Charities', href: '/charities' },
  { label: 'Artists', href: '/artists' },
  { label: 'News', href: '/news' },
]

export default function Nav() {
  return (
    <nav className="w-full px-8 py-5 flex items-center justify-between">
      <div className="flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-[11px] font-bold uppercase tracking-[0.16em] text-black hover:opacity-50 transition-opacity"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <button
        aria-label="Search"
        className="text-black hover:opacity-50 transition-opacity"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </button>
    </nav>
  )
}
