
import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Great_Vibes,
  Allura,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
  weight: "400",
});

const allura = Allura({
  subsets: ["latin"],
  variable: "--font-script-initial",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Hayden & Julianna | Wedding Invitation",
  description: "Join us as we celebrate the wedding of Hayden and Julianna.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Hayden & Julianna | Wedding Invitation",
    description: "A celebration of love, family and forever.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${greatVibes.variable} ${allura.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
