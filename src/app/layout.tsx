import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Fraunces, DM_Serif_Display, Space_Grotesk } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Chatbot } from "@/components/ai/Chatbot";
import { BackgroundOrbs } from "@/components/shared/BackgroundOrbs";
import { GradientMesh } from "@/components/shared/GradientMesh";
import { CursorGlow } from "@/components/shared/CursorGlow";
import { BackToTop } from "@/components/shared/BackToTop";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { SkipToContent } from "@/components/shared/SkipToContent";
import { KeyboardShortcuts } from "@/components/shared/KeyboardShortcuts";
import { AmbientParticles } from "@/components/shared/AmbientParticles";
import { ToastProvider } from "@/components/shared/Toast";
import { PageTransition } from "@/components/shared/PageTransition";
import { ThemeTransition } from "@/components/shared/ThemeTransition";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bharat Meridian — India's Global Progress Dashboard",
  description:
    "Explore how India ranks against the world across economy, society, governance, technology, education, healthcare, environment, and more. A consolidated view of global indices from the UN, World Bank, IMF, WHO, and other leading organizations.",
  keywords: [
    "India rankings",
    "global indices",
    "HDI",
    "GDP rank",
    "World Bank",
    "development indicators",
    "India comparison",
  ],
  openGraph: {
    title: "Bharat Meridian — India's Global Progress Dashboard",
    description: "India's single destination for 60+ global indicators across 30+ countries.",
    type: "website",
    siteName: "Bharat Meridian",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Bharat Meridian Dashboard" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat Meridian — India's Global Progress Dashboard",
    description: "India's single destination for 60+ global indicators across 30+ countries.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSerif.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-paper">
        <SkipToContent />
        <ScrollProgress />
        <BackgroundOrbs />
        <GradientMesh />
        <AmbientParticles />
        <ThemeTransition />
        <CursorGlow />
        <ToastProvider>
          <TooltipProvider>
            <Header />
            <main id="main-content" className="flex-1 relative z-10 pt-[60px]">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <Chatbot />
            <BackToTop />
            <KeyboardShortcuts />
          </TooltipProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
