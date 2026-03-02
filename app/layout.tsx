import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '赤井大祐',
  description: 'Editor / Writer · Tokyo',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}