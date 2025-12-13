import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";
import { RadioProvider } from "@/components/radio/RadioProvider";
import { RadioPlayer } from "@/components/radio/RadioPlayer";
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
  title: "Muoroto FM - Mugambo Wa Ma (The Truthful Voice)",
  description: "Muoroto FM - Your trusted voice for news, music, and entertainment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <RadioProvider>
            <Toaster position="top-center" />
            {children}
            <RadioPlayer />
          </RadioProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
