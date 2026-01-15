import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" })

export const metadata: Metadata = {
  title: "Md Shahnawaz | Network Engineer",
  description:
    "Network Engineer | IT Infrastructure | AI Surveillance - Professional portfolio showcasing expertise in enterprise networking, server management, and surveillance systems.",
  generator: "v0.app",
  keywords: ["Network Engineer", "IT Infrastructure", "AI Surveillance", "Linux Server", "CCTV"],
  authors: [{ name: "Md Shahnawaz" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Shahnawaz Portfolio",
  },
  openGraph: {
    title: "Md Shahnawaz | Network Engineer",
    description: "Network Engineer | IT Infrastructure | AI Surveillance",
    url: "https://orionintegra.in",
    siteName: "Md Shahnawaz Portfolio",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192.jpg" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
