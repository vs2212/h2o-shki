import "./globals.css"
import type { Metadata } from "next"
import { Nunito, Comfortaa } from "next/font/google"

const nunito = Nunito({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
})

const comfortaa = Comfortaa({
  subsets: ["latin", "cyrillic"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  title: "H2O'шки",
  description: "Kids swimming center",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={`${nunito.variable} ${comfortaa.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}