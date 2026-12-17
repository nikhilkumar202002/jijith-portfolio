import type { Metadata } from "next";
import { Google_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./component/layout/Header";
import Footer from "./component/layout/Footer";
import Preloader from "./component/ui/Preloader";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
  adjustFontFallback: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jijith R. Nair – Multimedia & Motion Graphics Designer",
  description:
    "Explore Jijith R. Nair's creative portfolio, featuring graphic design, motion graphics, video editing, branding and digital marketing creatives.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/Logo/jijithrnair-logo-favicon.png", type: "image/png" },
    ],
    apple: "/Logo/jijithrnair-logo-favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-preloading=""
      className={`${googleSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip">
        <noscript>
          <style>{`[data-preloader]{display:none!important}html[data-preloading]{overflow:auto!important}`}</style>
        </noscript>
        <Preloader />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
