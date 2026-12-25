import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import BackToTop from "@/components/back-to-top";
const geist = Geist({ 
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://aymanmohamed.dev'),
  title: 'Ayman Mohamed | Full-Stack Developer',
  description: 'Building scalable digital products with React & Laravel. I help startups and businesses turn complex ideas into high-performance web applications.',
  keywords: ['Full-Stack Developer', 'React', 'Next.js', 'Laravel', 'Web Development', 'SaaS', 'API Development'],
  authors: [{ name: 'Ayman Mohamed' }],
  creator: 'Ayman Mohamed',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aymanmohamed.dev',
    title: 'Ayman Mohamed | Full-Stack Developer',
    description: 'Building scalable digital products with React & Laravel.',
    siteName: 'Ayman Mohamed',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayman Mohamed | Full-Stack Developer',
    description: 'Building scalable digital products with React & Laravel.',
    creator: '@aymanmohamed',
  },
  icons: {
    icon: [
      {
        url: '/me.jpeg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/me.jpeg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/me.jpeg',
        type: 'image/jpeg',
      },
    ],
    apple: '/me.jpeg',
  },
}

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground overflow-x-hidden">
        {children}
        <BackToTop />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
