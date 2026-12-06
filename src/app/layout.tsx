
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Website Metadata - for SEO
export const metadata: Metadata = {
  metadataBase: new URL("https://sathsaraniii.github.io"),

  title: "Sathsarani Amarasinghe | Developer Portfolio",

  description:
    "Computer Science and Engineering undergraduate at the University of Moratuwa, passionate about software engineering, Agentic AI, and intelligent systems.",

  keywords: [
    "Sathsarani Amarasinghe",
    "Software Engineering",
    "Agentic AI",
    "Full Stack Development",
    "University of Moratuwa",
  ],

  authors: [{ name: "Sathsarani Amarasinghe" }],
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
