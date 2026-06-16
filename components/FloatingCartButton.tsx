'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface FloatingCartButtonProps {
  cartCount: number
  onClick: () => void
}

export default function FloatingCartButton({ cartCount, onClick }: FloatingCartButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 w-16 h-16 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-2xl flex items-center justify-center text-3xl border-2 border-primary-foreground z-30"
    >
      🛒
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            className="absolute -top-2 -right-2 bg-secondary text-background font-bold rounded-full w-6 h-6 flex items-center justify-center text-xs border-2 border-primary-foreground"
          >
            {cartCount}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
