import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Saad Mehmood — BSCS Student & Developer',
  description: 'Portfolio of Saad Mehmood, BSCS Student',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
