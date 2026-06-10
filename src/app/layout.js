import './globals.css'

export const metadata = {
  title: 'Urban Gallery — Art That Holds Memories',
  description: 'Handcrafted resin art that turns moments into timeless keepsakes. Personalised frames, Nikkah frames, wedding cards, clocks, and wall art — crafted with love.',
  keywords: 'resin art, personalised gifts, handcrafted, luxury decor, wedding gifts, Islamic calligraphy',
  openGraph: {
    title: 'Urban Gallery — Art That Holds Memories',
    description: 'Handcrafted resin art that turns moments into timeless keepsakes.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}