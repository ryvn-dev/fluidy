import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'fluidy — Web 3D Modeling',
  description: 'A beginner-friendly web-based 3D modeling tool.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  )
}
