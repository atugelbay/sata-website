'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-p2 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Команда, которая делает движение
        </h2>
        <div className="max-w-3xl space-y-4 text-lg text-muted">
          <p>
            Мы небольшая, быстрая команда: проджект/сейлз + фронтенд + бэкенд. 
            Пишем на Go/Node, фронт — React/Next.js. Разворачиваем на Vercel/Render, 
            настраиваем CI/CD, метрику и SEO.
          </p>
          <p>
            Каждый проект — это полный цикл разработки с акцентом на безопасность, 
            производительность и user experience. Используем современные технологии 
            и лучшие практики индустрии.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            { title: 'Быстрая разработка', desc: 'От идеи до продакшена за 10 дней' },
            { title: 'Полный стек', desc: 'Дизайн, фронтенд, бэкенд, деплой' },
            { title: 'Современные технологии', desc: 'Go, Next.js, PostgreSQL, Docker' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="p-6 bg-p1 rounded-xl border border-gray-800 hover:border-brand/30 transition-colors"
            >
              <h3 className="text-xl font-bold mb-2 text-brand">{item.title}</h3>
              <p className="text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
