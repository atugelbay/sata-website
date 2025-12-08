'use client'

import { motion } from 'framer-motion'

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, backgroundColor: 'transparent' }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="fixed inset-0 bg-bg z-50 flex items-center justify-center"
    >
      <div className="relative w-32 h-32">
        <motion.div
          className="absolute inset-0 border-4 border-transparent border-t-brand rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          style={{ filter: 'drop-shadow(0 0 8px rgba(108, 240, 255, 0.5))' }}
        />
        <motion.div
          className="absolute inset-2 border-4 border-transparent border-t-brand2 rounded-full opacity-85"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full"
          style={{ boxShadow: '0 0 30px rgba(255,255,255,0.9), 0 0 70px rgba(108,240,255,0.5)' }}
        />
      </div>
    </motion.div>
  )
}
