import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

<body className={inter.className}></body>

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Neel Gujarathi | Software Developer',
  description: 'Software Developer specializing in backend development, DSA, and system design. Currently open to opportunities.',
  icons: {
    icon: [
      {
        url: '/dev.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/dev.jpg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/dev.jpg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/dev.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
        {children}
        </div>
        <Analytics />
      </body>
    </html>
  )
}
