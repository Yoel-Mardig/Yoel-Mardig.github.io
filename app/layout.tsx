import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Yoel Mardig — Mechanical Engineer & Data Analyst',
  description:
    'Mechanical engineering graduate from UCT combining thermodynamics, fluid mechanics, and computational modelling with Python-driven data analysis.',
  openGraph: {
    title: 'Yoel Mardig — Portfolio',
    description:
      'Mechanical engineering graduate from UCT combining thermodynamics, fluid mechanics, and computational modelling with Python-driven data analysis.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  )
}
