import type { Metadata } from "next";
import {
  Space_Grotesk,
  Crimson_Pro,
  Crimson_Text,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  weight: ["400", "500"],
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

export const metadata: Metadata = {
  title: "Fable: Chapter 01 — The Space Between Idea & Reality",
  description:
    "Fable: Chapter 01 is a national-level 24-hour hackathon by μLearn CEM, bringing builders together to create, collaborate, and explore what's possible.",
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
      </body>
    </html>
  );
}
