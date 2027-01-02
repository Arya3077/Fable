import type { Metadata } from "next";
import {
  Space_Grotesk,
  Crimson_Pro,
  Crimson_Text,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const crimsonText = Crimson_Text({
  variable: "--font-crimson-text",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const TITLE = "Fable: Chapter 01 - The Space between Idea & Reality | Hackathon";
const DESCRIPTION =
  "Fable: Chapter 01 is a national-level 24-hour hackathon by CODIAC, EPIC and μLearn CEM ⨯ Sathwa’27, bringing builders together to create, collaborate, and explore what's possible.";

export const metadata: Metadata = {
  // Social images need an absolute URL. Override with NEXT_PUBLIC_SITE_URL (e.g. for a custom domain).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://fable-chapter-01.vercel.app"),
  title: TITLE,
  description: DESCRIPTION,
  icons: {
    icon: "/assets/fable-logogogo.png",
    apple: "/assets/fable-logogogo.png",
  },
  openGraph: {
    type: "website",
    siteName: "Fable: Chapter 01",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/assets/meta-image.png",
        width: 1200,
        height: 630,
        alt: "Fable: Chapter 01",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/assets/meta-image.png"],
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
      className={`${spaceGrotesk.variable} ${crimsonPro.variable} ${crimsonText.variable} ${plusJakartaSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#ebebeb] text-black font-sans selection:bg-[#2551f2] selection:text-white">
        {children}
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="1b72fa6d-0bfe-47a8-a86b-757cbb095f0c"
          strategy="afterInteractive"
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
