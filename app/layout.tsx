import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TanstackProvider } from "@/components/providers/tanstack";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "@/components/ui/sonner";
import { PWAInstallTourProviderLayer } from "@/components/pwa-install-tour-provider";
import { env } from "@/lib/env";
import localFont from "next/font/local";

// Font di-self-host supaya build tidak bergantung pada fetch Google Fonts.
// Ref: https://github.com/vercel/next.js/issues/99114
const inter = localFont({
  src: "../public/fonts/inter-latin-var.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

const mono = localFont({
  src: "../public/fonts/jetbrains-mono-latin-var.woff2",
  weight: "400 500",
  style: "normal",
  display: "swap",
  variable: "--font-mono",
});

const fraunces = localFont({
  src: [
    { path: "../public/fonts/fraunces-latin-var.woff2", style: "normal" },
    { path: "../public/fonts/fraunces-latin-var-italic.woff2", style: "italic" },
  ],
  weight: "100 900",
  display: "swap",
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Portal PPI Bartin",
    template: "%s | Portal PPI Bartin",
  },
  description: "Portal Resmi Perhimpunan Pelajar Indonesia di Bartin",
  icons: {
    icon: [
      { url: "/logo-ppi-webp.webp", type: "image/webp" },
      { url: "/logo-ppi.png", type: "image/png" },
    ],
    apple: [
      { url: "/logo-ppi-webp.webp", type: "image/webp" },
      { url: "/logo-ppi.png", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Portal PPI Bartin",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Portal PPI Bartin",
    title: "Portal PPI Bartin",
    description: "Portal Resmi Perhimpunan Pelajar Indonesia di Bartin",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portal PPI Bartin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal PPI Bartin",
    description: "Portal Resmi Perhimpunan Pelajar Indonesia di Bartin",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5edd8" },
    { media: "(prefers-color-scheme: dark)", color: "#14100f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${mono.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body className="relative min-h-screen w-full overflow-x-clip antialiased">
        <main>
          <ThemeProvider
            attribute="data-theme"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <TanstackProvider>
              <Toaster position="top-center" />
              <SpeedInsights />
              <PWAInstallTourProviderLayer>
                {children}
              </PWAInstallTourProviderLayer>
            </TanstackProvider>
          </ThemeProvider>
        </main>
      </body>
    </html>
  );
}
