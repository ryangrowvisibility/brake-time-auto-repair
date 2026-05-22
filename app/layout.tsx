import type { Metadata } from "next";
import { Sora, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Brake Time Auto Repair | North Highlands' 5-Star ASE Mechanic",
  description:
    "Brake Time Auto Repair on Watt Ave in North Highlands — a perfect 5.0 across 110+ Google reviews. ASE-certified, owner-run by Joe. Brakes, suspension, A/C, engine, transmission, diagnostics. Honest every time.",
  openGraph: {
    title: "Brake Time Auto Repair | North Highlands, CA",
    description:
      "110+ five-star reviews. ASE certified. Owner Joe tells you what you actually need — and what you don't.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} antialiased`}>
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
