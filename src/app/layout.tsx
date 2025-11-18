import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "PitchBlu - Connect, Create, Pitch",
    template: "%s | PitchBlu",
  },
  description: "A platform for connecting creators, building your circle, and sharing your pitches. Join the community of filmmakers, actors, and creative professionals.",
  keywords: ["pitch", "network", "social", "creators", "filmmaking", "entertainment", "collaboration"],
  authors: [{ name: "PitchBlu Team" }],
  creator: "PitchBlu",
  publisher: "PitchBlu",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://pitchblu.com"),
  openGraph: {
    title: "PitchBlu - Connect, Create, Pitch",
    description: "A platform for connecting creators, building your circle, and sharing your pitches",
    type: "website",
    locale: "en_US",
    siteName: "PitchBlu",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PitchBlu - Connect, Create, Pitch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PitchBlu - Connect, Create, Pitch",
    description: "A platform for connecting creators, building your circle, and sharing your pitches",
    creator: "@pitchblu",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

