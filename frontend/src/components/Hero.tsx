'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-gradient-to-b from-p1 to-p2 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          Сайты и веб‑приложения <br />
          под ключ за 10 дней
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-8">
          Дизайн → фронтенд → бэкенд → деплой. Бесплатный макет главной за 24 часа.
        </p>
        <div className="flex gap-4 flex-wrap">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-4 bg-gradient-to-r from-brand to-brand2 text-bg font-bold rounded-xl shadow-lg hover:shadow-brand/20 transition-shadow"
          >
            Обсудить проект
          </motion.a>
          <motion.a
            href="#portfolio"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-4 border border-gray-700 text-text font-bold rounded-xl hover:border-gray-600 transition-colors"
          >
            Смотреть кейсы
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
