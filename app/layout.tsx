import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SITE_IDENTITY } from "@/data/profile";
import {
  buildAbsoluteUrl,
  HOME_SOCIAL_IMAGE,
  SITE_LOCALE,
  SITE_METADATA_BASE,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const DEFAULT_TITLE = `${SITE_IDENTITY.fullName} | ${SITE_IDENTITY.presentation}`;
const SITE_HOME_URL = buildAbsoluteUrl("/");

export const metadata: Metadata = {
  ...(SITE_METADATA_BASE ? { metadataBase: SITE_METADATA_BASE } : {}),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_IDENTITY.fullName}`,
  },
  description: SITE_IDENTITY.metadataDescription,
  authors: [{ name: SITE_IDENTITY.fullName }],
  creator: SITE_IDENTITY.fullName,
  openGraph: {
    title: DEFAULT_TITLE,
    description: SITE_IDENTITY.metadataDescription,
    siteName: SITE_IDENTITY.fullName,
    locale: SITE_LOCALE.openGraph,
    type: "website",
    ...(SITE_HOME_URL ? { url: SITE_HOME_URL } : {}),
    ...(HOME_SOCIAL_IMAGE ? { images: [HOME_SOCIAL_IMAGE] } : {}),
  },
  twitter: {
    card: HOME_SOCIAL_IMAGE ? "summary_large_image" : "summary",
    title: DEFAULT_TITLE,
    description: SITE_IDENTITY.metadataDescription,
    ...(HOME_SOCIAL_IMAGE ? { images: [HOME_SOCIAL_IMAGE] } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={SITE_LOCALE.htmlLang}
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-canvas text-ink-primary antialiased">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-ink-primary focus:ring-1 focus:ring-white/20"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
