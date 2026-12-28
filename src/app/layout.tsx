import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Malayalam, Source_Serif_4 } from "next/font/google";
import { AppProviders } from "@/components/shared/app-providers";
import { THEME_INIT_SCRIPT } from "@/components/shared/theme-provider";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-serif",
  display: "swap",
});

const notoSansMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-malayalam",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.appName} — ${SITE_CONFIG.phaseLabel}`,
    template: `%s · ${SITE_CONFIG.appName}`,
  },
  description: `${INSTITUTION_CONFIG.tagline} Phase 1 frontend prototype (DEMO MODE) for ${INSTITUTION_CONFIG.name}, ${INSTITUTION_CONFIG.university}.`,
  applicationName: SITE_CONFIG.appName,
  appleWebApp: {
    capable: true,
    title: SITE_CONFIG.appName,
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#102A43" },
    { media: "(prefers-color-scheme: dark)", color: "#09131E" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sourceSerif.variable} ${notoSansMalayalam.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
