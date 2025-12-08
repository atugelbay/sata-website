'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

interface HeaderProps {
  sections: string[]
  onSectionChange: (index: number) => void
}

export default function Header({ sections, onSectionChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleMenuClick = (index: number) => {
    onSectionChange(index)
    setMobileMenuOpen(false)
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 2.2 }}
        className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between backdrop-blur-sm bg-bg/80"
      >
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8"
          >
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="var(--brand)" />
                <stop offset="1" stopColor="var(--brand2)" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="28" stroke="url(#g)" strokeWidth="4" />
            <path
              d="M18 44 L18 20 L34 20 C41.5 20 46 24.5 46 32 C46 39.5 41.5 44 34 44 Z"
              fill="url(#g)"
            />
          </svg>
          <span className="text-lg font-bold tracking-wide">DVIZHNYAK</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6">
          {sections.map((section, index) => (
            <button
              key={section}
              onClick={() => onSectionChange(index)}
              className="text-sm text-muted hover:text-brand transition-colors"
            >
              {section}
            </button>
          ))}
        </nav>

        {/* Mobile Burger Menu */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-text block transition-all"
          />
          <motion.span
            animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-0.5 bg-text block transition-all"
          />
          <motion.span
            animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-text block transition-all"
          />
        </button>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-30 bg-p1 md:hidden"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-8">
              {sections.map((section, index) => (
                <motion.button
                  key={section}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleMenuClick(index)}
                  className="text-2xl text-muted hover:text-brand transition-colors"
                >
                  {section}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
