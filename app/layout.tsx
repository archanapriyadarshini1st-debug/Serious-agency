import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScrollProvider } from "@/lib/lenis";
import { Cursor } from "@/components/cursor";
import { Nav } from "@/components/nav";
import { Preloader } from "@/components/preloader";

const sourceSerif = localFont({
  src: [
    { path: "./fonts/serif-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/serif-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-source-serif",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono-400.woff2",
  variable: "--font-jetbrains",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Serious® — A Digital Studio for Serious Brands",
  description:
    "Serious is an award-winning digital studio crafting branded websites, products and 3D experiences with motion, WebGL and a warm, human touch.",
  keywords: [
    "digital agency",
    "web design",
    "WebGL",
    "Three.js",
    "creative development",
    "branding",
    "motion design",
    "award-winning agency",
  ],
  openGraph: {
    title: "Serious® — A Digital Studio for Serious Brands",
    description:
      "Award-grade websites, brands and 3D experiences. No templates. No boring. Just work that actually works.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f5",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${inter.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="grain min-h-full">
        <SmoothScrollProvider>
          <Preloader />
          <Cursor />
          <Nav />
          <main>{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
