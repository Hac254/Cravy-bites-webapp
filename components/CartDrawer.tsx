'use client'

import { motion, AnimatePresence } from 'framer-motion'
import type { CartItem } from '@/app/page'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  cartItems: CartItem[]
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemoveItem: (id: string) => void
  cartTotal: number
}

const WHATSAPP_NUMBER = '254123456789' // Replace with actual number

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  cartTotal,
}: CartDrawerProps) {
  const handleWhatsAppOrder = () => {
    if (cartItems.length === 0) return

    const orderMessage = cartItems
      .map(item => `${item.quantity}x ${item.name} (KES ${item.price.toLocaleString()})`)
      .join('\n')

    const fullMessage = `Hello Cravy Bites! I'd like to order:\n\n${orderMessage}\n\nTotal: KES ${cartTotal.toLocaleString()}\n\nPlease confirm my order!`
    const encoded = encodeURIComponent(fullMessage)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed right-0 top-0 h-full w-full sm:w-96 bg-background border-l border-border z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-2xl font-bold">Your Cart</h2>
              <button
                onClick={onClose}
                className="text-2xl hover:text-primary transition"
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="text-6xl mb-4">🛒</div>
                  <p className="text-muted text-lg">Your cart is empty</p>
                  <p className="text-muted text-sm">Start ordering delicious food!</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-card rounded-lg p-4 border border-border"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold">{item.name}</h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-muted hover:text-primary transition"
                        aria-label="Remove item"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-muted">KES {item.price.toLocaleString()}</span>
                      <div className="flex items-center gap-2 bg-primary/10 rounded px-2 py-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="text-primary font-bold hover:bg-primary/20 rounded px-1 transition"
                        >
                          −
                        </button>
                        <span className="font-bold text-primary w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="text-primary font-bold hover:bg-primary/20 rounded px-1 transition"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="mt-2 text-right text-sm font-bold">
                      Subtotal: KES {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-border p-6 space-y-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span className="text-secondary">KES {cartTotal.toLocaleString()}</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-success hover:bg-success/90 text-background font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <span className="text-xl">💬</span>
                  Send Order via WhatsApp
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
