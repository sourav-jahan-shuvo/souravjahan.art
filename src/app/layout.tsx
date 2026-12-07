import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Sourav Jahan Shuvo | Artist · Actor · Filmmaker",
  description:
    "Portfolio of Sourav Jahan Shuvo — Exploring stories through performance, theatre, and cinema. Casting reference, theatre experience, and filmmaking collaborations.",
  keywords: [
    "Sourav Jahan Shuvo",
    "Actor",
    "Filmmaker",
    "Theatre Artist",
    "Casting Profile",
    "Bangladeshi Cinema",
    "Dhaka",
    "Chattogram",
  ],
  authors: [{ name: "Sourav Jahan Shuvo" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-ink text-paper antialiased">{children}</body>
    </html>
  );
}
