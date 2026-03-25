import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import localFont from "next/font/local";
import "./globals.css";

import Footer from "./components/footer";
import DesktopHeader from "./components/header/desktop";
import Provider from "./components/provider";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script />
      </head>

      <body className={`${meanKorean.className} antialiased`}>
        <ThemeProvider attribute="class">
          <Provider>
            <DesktopHeader />
            {children}
            <Footer />
          </Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
