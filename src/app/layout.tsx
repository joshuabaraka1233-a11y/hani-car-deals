import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hani Car Deals | Find Your Next Drive",
  description: "Discover your next vehicle with Hani Car Deals on Ngong Road, Nairobi. Contact our team on WhatsApp for current availability and prices.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
