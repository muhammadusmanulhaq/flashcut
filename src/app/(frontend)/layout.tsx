import React from 'react'
import { Fredoka, Nunito } from 'next/font/google'
import './styles.css'

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
})

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-body',
})

export const metadata = {
  title: 'FlashCut — Watch less. Know more.',
  description:
    'FlashCut turns any video into a crisp, readable summary in seconds. Paste a YouTube link or upload a file and get the gist.',
  openGraph: {
    title: 'FlashCut — Watch less. Know more.',
    description: 'Turn any video into a crisp, readable summary in seconds.',
    type: 'website',
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  )
}
