import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import Footer from "./components/footer";
import DesktopHeader from "./components/header/desktop";
import Provider from "./components/provider";

import { DarkModeProvider } from "./contexts/dark-mode/dark-mode-context";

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
        <script
          dangerouslySetInnerHTML={{
            __html: `(function() {
                const mode = localStorage.getItem("mode");
                if (mode === "dark") {
                  document.documentElement.classList.add("dark");
                }
            })();`,
          }}
        />
      </head>

      <body className={`${meanKorean.className} antialiased`}>
        <div className="center fixed top-0 left-0 z-50 flex h-10 w-10 bg-red-500 text-base font-bold text-black max-lg:bg-amber-500 max-md:bg-amber-300 max-sm:bg-green-400">
          <div className="max-lg:hidden">기존</div>
          <div className="hidden md:block lg:hidden">lg 990</div>
          <div className="hidden sm:block md:hidden">md 700</div>
          <div className="sm:hidden">sm 420</div>
        </div>

        <DarkModeProvider>
          <Provider>
            <DesktopHeader />
            {children}
            <Footer />
          </Provider>
        </DarkModeProvider>
      </body>
    </html>
  );
}
