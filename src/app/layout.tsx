import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { AppConvexProvider } from "@/components/providers/convex-provider";
import { siteUrl } from "@/content/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const base = siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: "Daylo \u2014 Know exactly what your team should do today",
  description:
    "Daylo turns every project, deadline and request into one clear daily plan, so nothing slips and nobody has to chase updates.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <AppConvexProvider>{children}</AppConvexProvider>
      </body>
    </html>
  );
}
