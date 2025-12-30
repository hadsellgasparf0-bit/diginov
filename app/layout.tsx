import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// <CHANGE> Using Inter font for clean typography
const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Diginov Engineering - Innover. Sécuriser. Connecter.",
  description:
    "Diginov Engineering est une entreprise tunisienne spécialisée en développement sur-mesure, cybersécurité, infrastructure réseaux et VoIP.",
  keywords: ["Diginov", "Engineering", "Tunisia", "Développement", "Cybersécurité", "VoIP", "Infrastructure"],
  authors: [{ name: "Diginov Engineering" }],
  openGraph: {
    title: "Diginov Engineering - Innover. Sécuriser. Connecter.",
    description: "Solutions innovantes en développement, cybersécurité et infrastructure réseaux",
    type: "website",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
