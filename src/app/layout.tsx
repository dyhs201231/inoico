import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import DesktopHeader from "./components/header/desktop";

const meanKorean = localFont({
  src: "../fonts/mean_korean.ttf",
  variable: "--font-mean-korean",
});

export const metadata: Metadata = {
  title: "inoico",
  description: "이노이코(이노이커)",
  icons: {
    icon: "/inoico.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <DesktopHeader />
      <body className={`${meanKorean.className} antialiased`}>{children}</body>
    </html>
  );
}
