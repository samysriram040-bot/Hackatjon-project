import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from './providers'
import { StudentsProvider } from '@/contexts/StudentsContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Student Identity Blockchain',
  description: 'Secure blockchain-based digital identity verification for students',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            <StudentsProvider>
              {children}
            </StudentsProvider>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  )
}
