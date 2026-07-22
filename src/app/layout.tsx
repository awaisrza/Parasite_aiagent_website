import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const display = Instrument_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Parasaite | AI Voice Agents for Business Phone Calls",
  description:
    "Parasaite builds AI employees that answer calls, qualify leads, book appointments, and update your CRM — 24/7.",
  keywords: [
    "AI voice agents",
    "AI phone agents",
    "inbound call automation",
    "outbound sales AI",
    "appointment booking",
    "Parasaite",
  ],
  openGraph: {
    title: "Parasaite | AI Voice Agents",
    description:
      "Every call answered. Every lead qualified. Every appointment booked.",
    type: "website",
    siteName: "Parasaite",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parasaite | AI Voice Agents",
    description:
      "AI voice agents that answer, qualify, book, and support — around the clock.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${serif.variable} h-full`}
    >
      <body className="noise min-h-full antialiased">{children}</body>
    </html>
  );
}
