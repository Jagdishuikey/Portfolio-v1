import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import LoadingScreen from "@/components/providers/LoadingScreen";
import CustomCursor from "@/components/effects/CustomCursor";
import SpotlightEffect from "@/components/effects/SpotlightEffect";
import AuroraBackground from "@/components/effects/AuroraBackground";
import GridBackground from "@/components/effects/GridBackground";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/ui/CommandPalette";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jagdish Uikey | Full Stack Developer Portfolio",
  description:
    "Explore the award-winning developer portfolio of Jagdish Uikey. Specializing in Next.js, React, Node.js, and scaling high-performance web applications.",
  metadataBase: new URL("https://jagdishuikey.dev"),
  openGraph: {
    title: "Jagdish Uikey | Full Stack Developer Portfolio",
    description:
      "Explore the award-winning developer portfolio of Jagdish Uikey. Specializing in Next.js, React, Node.js, and scaling high-performance web applications.",
    url: "https://jagdishuikey.dev",
    siteName: "Jagdish Uikey Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jagdish Uikey | Full Stack Developer Portfolio",
    description:
      "Explore the award-winning developer portfolio of Jagdish Uikey. Specializing in Next.js, React, Node.js, and scaling high-performance web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased bg-bg-primary text-text-primary overflow-x-hidden selection:bg-blue-500/30 selection:text-white">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <ThemeProvider>
          <LoadingScreen>
            {/* Global effects */}
            <CustomCursor />
            <SpotlightEffect />
            <AuroraBackground />
            <GridBackground />
            <ScrollProgress />
            <CommandPalette />

            {/* Layout */}
            <Navbar />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <Footer />
          </LoadingScreen>
        </ThemeProvider>
      </body>
    </html>
  );
}
