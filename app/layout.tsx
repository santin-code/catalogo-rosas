import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Catálogo de Ramos de Rosas',
  description: 'Encuentra el ramo perfecto de rosas para cualquier ocasión',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
