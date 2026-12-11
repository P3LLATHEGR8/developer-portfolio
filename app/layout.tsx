import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { identity } from "@/lib/identity";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${identity.name} | Front-end Developer Portfolio`,
    template: `%s | ${identity.name}`,
  },
  description:
    `Portfolio of ${identity.name} (${identity.alias}), bringing together front-end development, UI/UX, and product design.`,
  applicationName: `${identity.name} Portfolio`,
  openGraph: {
    type: "website",
    title: `${identity.name} | Front-end Developer Portfolio`,
    description:
      `Selected front-end projects by ${identity.name}, shaped by a UI/UX and product design perspective.`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#12101D] focus:px-4 focus:py-3 focus:text-sm focus:text-[#F5F2FA]"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
