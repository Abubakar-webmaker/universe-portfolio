
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./cosmic-background.css";

import CosmicBackground from "../components/shared/CosmicBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abu Bakar | Full Stack Developer",
  description:
    "Explore Abubakar's professional journey, technical expertise and projects through a cinematic universe experience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CosmicBackground />

        <div className="site-content">
          {children}
        </div>
      </body>
    </html>
  );
}
