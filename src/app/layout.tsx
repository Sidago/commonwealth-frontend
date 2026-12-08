import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/common/Nav";
import SearchModal from "@/components/search/SearchModal";
import TopLoader from "@/components/common/TopLoader";
import { getGlobal } from "@/lib/api/api";
import { checkStrapiHealth } from "@/lib/api/client";

export async function generateMetadata(): Promise<Metadata> {
  const global = await getGlobal();
  const seo = global.defaultSeo;

  return {
    title: {
      default: seo?.metaTitle ?? global.siteName,
      template: `%s — ${global.siteName}`,
    },
    description: seo?.metaDescription ?? global.siteDescription,
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    openGraph: {
      siteName: global.siteName,
      ...(seo?.metaImage && { images: [{ url: seo.metaImage.url }] }),
    },
    robots: seo?.metaRobots ?? "index, follow",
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
    <html lang="en">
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
