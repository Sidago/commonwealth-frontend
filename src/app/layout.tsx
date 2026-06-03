import type { Metadata } from "next";
import Script from "next/script";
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
  const isDev = process.env.NODE_ENV === "development";
  await checkStrapiHealth();
  const global = await getGlobal();
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col text-black font-sans selection:bg-black selection:text-[#FFD200]">
        {isDev && (
          <Script
            id="hmr-error-suppressor"
            strategy="beforeInteractive"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{
              __html: `(function(){window.addEventListener('error',function(e){if(e.error&&typeof e.error.message==='string'&&e.error.message.indexOf('Router action dispatched before initialization')!==-1){e.stopImmediatePropagation();e.preventDefault();}},true);})();`,
            }}
          />
        )}
        <TopLoader />
        <Navigation navLinks={global.navigationLinks} />
        <SearchModal />
        {children}
      </body>
    </html>
  );
}
