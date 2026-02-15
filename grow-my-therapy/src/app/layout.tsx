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

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds | Licensed Therapist in Santa Monica, CA | Anxiety, Trauma & Relationship Therapy",
  description: "Compassionate, trauma-informed therapy in Santa Monica. Dr. Maya Reynolds specializes in anxiety, relationship issues, and life transitions. EMDR, CBT, and Somatic Experiencing. In-person and virtual sessions available.",
  keywords: ["therapist Santa Monica", "anxiety therapy Los Angeles", "trauma therapy California", "EMDR therapist", "relationship counseling Santa Monica", "Dr. Maya Reynolds"],
  openGraph: {
    title: "Dr. Maya Reynolds - Licensed Therapist in Santa Monica",
    description: "Compassionate therapy for anxiety, trauma, and life transitions in Santa Monica, CA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
