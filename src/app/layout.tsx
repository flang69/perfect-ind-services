import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/site-shell";

export const metadata: Metadata = {
  title: { default: "Perfect Industrial Services | Travel, Packaging & Farming", template: "%s | Perfect Industrial Services" },
  description: "Thoughtful travel experiences, dependable wooden packaging solutions and no-chemical farming from Perfect Industrial Services.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  openGraph: { title: "Perfect Industrial Services", description: "Travel. Craft. Grow.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
