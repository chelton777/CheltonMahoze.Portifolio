import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'Chelton Mahoze - Designer UX & UI | Portfolio Premium',
  description: 'Portfolio profissional de Chelton Mahoze, Designer UX & UI especializado em criar experiências digitais excepcionais, interfaces intuitivas e design centrado no usuário.',
  keywords: ['UX Design', 'UI Design', 'Portfolio', 'Designer', 'Experiência do Usuário', 'Interface Design', 'Chelton Mahoze'],
  authors: [{ name: 'Chelton Mahoze' }],
  creator: 'Chelton Mahoze',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://chelton-portfolio.vercel.app',
    title: 'Chelton Mahoze - Designer UX & UI',
    description: 'Portfolio profissional de design UX & UI com projetos e case studies',
    siteName: 'Chelton Mahoze Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chelton Mahoze - Designer UX & UI',
    description: 'Portfolio profissional de design UX & UI',
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0d0d0d' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} ${jetbrainsMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
