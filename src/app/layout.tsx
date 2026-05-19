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
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex flex-col text-black font-sans selection:bg-black selection:text-[#FFD200]">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
