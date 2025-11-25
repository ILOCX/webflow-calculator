import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Calculator - Webflow Cloud',
  description: 'A calculator application built with Next.js for Webflow Cloud',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
