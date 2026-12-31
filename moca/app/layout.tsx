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

// Each theme has its own lettering. The browser only downloads the ones in use.
const FONTS = [
  "https://fonts.googleapis.com/css2?family=Yeseva+One&family=Oxygen:wght@300;400;700&family=Texturina:opsz,wght@12..72,300;12..72,800&family=Josefin+Sans:wght@400;500;700&family=Almendra:wght@700&family=Urbanist:wght@300;400;500;700&family=Skranji:wght@700&family=Varela+Round&family=Caprasimo&family=Figtree:wght@300;400;500;700&family=Fredoka:wght@300;600&family=Nunito+Sans:wght@400;500;700&display=swap",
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
