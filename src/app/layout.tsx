import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});
import Navigation from "@/components/common/Nav";
import SearchModal from "@/components/search/SearchModal";
import TopLoader from "@/components/common/TopLoader";
import { getGlobal } from "@/lib/api/api";
import { checkStrapiHealth } from "@/lib/api/client";
import { DEFAULT_DESCRIPTION, SITE_URL } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const global = await getGlobal();
  const seo = global.defaultSeo;

  // Staging/preview builds set NEXT_PUBLIC_NOINDEX=true to stay out of search.
  const noindex = process.env.NEXT_PUBLIC_NOINDEX === "true";

  return {
    title: {
      default: seo?.metaTitle ?? global.siteName,
      template: `%s | ${global.siteName}`,
    },
    description: seo?.metaDescription ?? global.siteDescription ?? DEFAULT_DESCRIPTION,
    metadataBase: new URL(SITE_URL),
    // Relative canonical: each page resolves it to its own path (no query string).
    alternates: { canonical: "./" },
    openGraph: {
      siteName: global.siteName,
      type: "website",
      locale: "en_US",
      ...(seo?.metaImage && { images: [{ url: seo.metaImage.url, width: 1200 }] }),
    },
    twitter: { card: "summary_large_image" },
    robots: noindex ? "noindex, nofollow" : (seo?.metaRobots ?? "index, follow"),
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await checkStrapiHealth();
  const global = await getGlobal();
  return (
    <html lang="en" className={ibmPlexSans.variable}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col text-black font-sans selection:bg-black selection:text-[#FFD200]"
      >
        <TopLoader />
        <Navigation navLinks={global.navigationLinks} />
        <SearchModal />
        {children}
      </body>
    </html>
  );
}
