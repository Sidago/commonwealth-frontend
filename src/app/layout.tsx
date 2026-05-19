import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/common/Nav";
import { getGlobal } from "@/lib/api/api";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isDev = process.env.NODE_ENV === "development";
  return (
    <html lang="en">
      <head>
        {isDev && (
          // Webpack HMR sends a SYNC message before React hydrates the App
          // Router. If the router throws "Router action dispatched before
          // initialization" and it goes uncaught, RuntimeErrorHandler sets
          // hadRuntimeError=true — and every subsequent HMR SYNC/BUILT
          // message then calls window.location.reload(), making an infinite
          // loop. This script runs synchronously before all bundles and
          // blocks the error from reaching RuntimeErrorHandler.
          <script
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{
              __html: `(function(){window.addEventListener('error',function(e){if(e.error&&typeof e.error.message==='string'&&e.error.message.indexOf('Router action dispatched before initialization')!==-1){e.stopImmediatePropagation();e.preventDefault();}},true);})();`,
            }}
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col text-black font-sans selection:bg-black selection:text-[#FFD200]">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
