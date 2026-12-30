import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/feedback";
import { IconSprite } from "@/components/icon-sprite";
import { PageEffects, Scene } from "@/components/page-frame";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, TabBar } from "@/components/site-header";
import { TimerDock, TimerWatch } from "@/components/timers";
import { themeScript } from "@/lib/theme";
import "./globals.css";
import "./moca.css";
import "./glass.css";

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(site ? `https://${site}` : "http://localhost:3000"),
  title: { default: "MOCA, My Own Cooking App", template: "%s | MOCA" },
  description: "Keep your recipes, scale them to the table and cook one step at a time.",
  applicationName: "MOCA",
};

export const viewport: Viewport = { themeColor: "#0C4535" };

// Each palette has its own lettering. The second link is only the apostrophe, because Laila sets its own too far from the letters.
const FONTS = [
  "https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@400;500;700&family=Aleo:wght@300;400;500;700&family=Jost:wght@200;400;500;600;700&family=Laila:wght@300;400;600;700&family=Marko+One&family=Josefin+Sans:wght@400;500;700&family=Texturina:opsz,wght@12..72,300;12..72,800&family=Oxygen:wght@300;400;700&family=Yeseva+One&display=swap",
  "https://fonts.googleapis.com/css2?family=Alegreya:wght@700&text=%E2%80%99&display=swap",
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
        <SiteHeader />
        <main id="app" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <TimerDock />
        <TabBar />
        <Toaster />
        <PageEffects />
        <TimerWatch />
      </body>
    </html>
  );
}
