'use client'

import { motion } from 'framer-motion'

export default function Reviews() {
  const reviews = [
    {
      name: 'Алексей М.',
      role: 'Основатель стартапа',
      text: 'Команда сделала MVP нашего продукта за 8 дней. Качество кода на высоте, все работает быстро и стабильно.',
      rating: 5,
    },
    {
      name: 'Мария К.',
      role: 'Маркетолог',
      text: 'Получили красивый лендинг с админкой. Теперь можем сами управлять контентом. Спасибо за терпение и помощь!',
      rating: 5,
    },
  ]

  return (
    <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-p2 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Отклики клиентов</h2>
        <p className="text-lg text-muted mb-12 max-w-2xl">
          На старте можем показать тестовые фидбэки из пилотных проектов — честно маркируем.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="p-6 bg-p1 rounded-xl border border-gray-800 hover:border-brand/30 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <svg
                    key={idx}
                    className="w-5 h-5 text-brand"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted mb-4">{review.text}</p>
              <div>
                <p className="font-semibold">{review.name}</p>
                <p className="text-sm text-muted">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
