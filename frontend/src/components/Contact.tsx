'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { contactsAPI } from '@/lib/api'
import { validateContactForm } from '@/lib/security'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    // Client-side validation
    const validation = validateContactForm(formData)
    if (!validation.valid) {
      setError(validation.errors.join('. '))
      setLoading(false)
      return
    }

    try {
      await contactsAPI.create(formData)
      setSuccess(true)
      setFormData({ name: '', email: '', message: '' })
      // Скрыть сообщение об успехе через 5 секунд
      setTimeout(() => setSuccess(false), 5000)
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Произошла ошибка. Попробуйте позже.'
      // Парсим ошибки валидации от Go
      if (errorMsg.includes('Message') && errorMsg.includes('min')) {
        setError('Сообщение должно содержать минимум 10 символов')
      } else if (errorMsg.includes('Invalid input detected')) {
        setError('Обнаружены недопустимые символы в форме')
      } else {
        setError(errorMsg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-gradient-to-b from-p1 to-p2 py-20">
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Давайте запустим ваш проект
            </h2>
            <p className="text-lg text-muted mb-8">
              Оставьте контакт — пришлём бесплатный макет главной в течение 24 часов.
            </p>
          </div>

          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-brand/10 rounded-lg">
                <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Email</p>
                <a href="mailto:hello@dvizhnyak.com" className="text-text hover:text-brand transition-colors">
                  hello@dvizhnyak.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-brand/10 rounded-lg">
                <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Телефон</p>
                <a href="tel:+79991234567" className="text-text hover:text-brand transition-colors">
                  +7 (999) 123-45-67
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-brand/10 rounded-lg">
                <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Офис</p>
                <p className="text-text">
                  Москва, ул. Примерная, д. 1<br />
                  БЦ "Технопарк", офис 404
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-brand/10 rounded-lg">
                <svg className="w-5 h-5 text-brand" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted mb-2">Мессенджеры</p>
                <div className="flex gap-3">
                  <a href="https://t.me/dvizhnyak" target="_blank" rel="noopener noreferrer" className="text-text hover:text-brand transition-colors">
                    Telegram
                  </a>
                  <span className="text-gray-700">•</span>
                  <a href="https://wa.me/79991234567" target="_blank" rel="noopener noreferrer" className="text-text hover:text-brand transition-colors">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="space-y-4 bg-p2 p-8 rounded-2xl border border-gray-800">
          <div>
            <input
              type="text"
              placeholder="Имя"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full px-4 py-3 bg-p2 border border-gray-800 rounded-xl text-text placeholder-muted focus:border-brand focus:outline-none transition-colors"
            />
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full px-4 py-3 bg-p2 border border-gray-800 rounded-xl text-text placeholder-muted focus:border-brand focus:outline-none transition-colors"
            />
          </div>

          <div>
            <textarea
              placeholder="Опишите задачу (минимум 10 символов)"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              minLength={10}
              rows={5}
              className="w-full px-4 py-3 bg-p2 border border-gray-800 rounded-xl text-text placeholder-muted focus:border-brand focus:outline-none transition-colors resize-none"
            />
            {formData.message.length > 0 && formData.message.length < 10 && (
              <p className="text-xs text-yellow-500 mt-1">
                Введите ещё {10 - formData.message.length} символов (минимум 10)
              </p>
            )}
          </div>

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-green-900/20 border border-green-500/50 rounded-xl text-green-400"
            >
              Спасибо! Мы свяжемся с вами в ближайшее время.
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-400"
            >
              {error}
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full px-6 py-4 bg-gradient-to-r from-brand to-brand2 text-bg font-bold rounded-xl shadow-lg hover:shadow-brand/20 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Отправка...' : 'Отправить'}
          </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
