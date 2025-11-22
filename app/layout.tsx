import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import { ReactQueryProvider } from './providers'
import { NavbarProvider } from '@/contexts/NavbarContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'JUMBO - User Management Dashboard',
  description: 'Manage users, activity, and access',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ReactQueryProvider>
          <NavbarProvider>
            <Navbar />
            <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
              {children}
            </main>
          </NavbarProvider>
        </ReactQueryProvider>
      </body>
    </html>
  )
}

