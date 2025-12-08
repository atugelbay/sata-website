import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DVIZHNYAK — Сайты и веб-приложения под ключ',
  description: 'Дизайн → фронтенд → бэкенд → деплой. Бесплатный макет главной за 24 часа.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
