import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Toaster } from "@/components/shared/feedback";
import { Painter } from "@/components/layout/appearance";
import { IconSprite } from "@/components/shared/icon-sprite";
import { PageEffects } from "@/components/layout/page-effects";
import { Scene } from "@/components/layout/scene";
import { PageTransition } from "@/components/layout/page-transition";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader, TabBar } from "@/components/layout/site-header";
import { TimerDock, TimerWatch } from "@/components/cook/timers";
import { themeScript } from "@/lib/theme";
import "@/styles/globals.css";
import "@/styles/moca.css";
import "@/styles/glass.css";
import "@/styles/hover.css";
import "@/styles/screens.css";

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(site ? `https://${site}` : "http://localhost:3000"),
  title: { default: "MOCA, My Own Cooking App", template: "%s | MOCA" },
  description: "Keep your recipes, scale them to the table and cook one step at a time.",
  applicationName: "MOCA",
};

export const viewport: Viewport = { themeColor: "#241705" };

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Texturina:opsz,wght@12..72,300;12..72,800&family=Josefin+Sans:wght@400;500;700&family=Almendra:wght@700&family=Urbanist:wght@300;400;500;700&family=Fredoka:wght@300;600&family=Nunito+Sans:wght@400;500;700&family=EB+Garamond:wght@400;600&family=Cormorant+Garamond:ital,wght@1,700&family=Jost:wght@300;400;500;700&display=swap",
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {FONTS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <IconSprite />
        <a className="skip" href="#app">
          Skip to content
        </a>
        <Scene />
        <ViewTransition name="bar" default="bar">
          <SiteHeader />
        </ViewTransition>
        <main id="app" tabIndex={-1}>
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
        <TimerDock />
        <ViewTransition name="tabs" default="bar">
          <TabBar />
        </ViewTransition>
        <Painter />
        <Toaster />
        <PageEffects />
        <TimerWatch />
      </body>
    </html>
  );
}
