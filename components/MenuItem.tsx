'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface MenuItemProps {
  item: {
    id: string
    name: string
    description: string
    price: number
    emoji: string
  }
  onAddToCart: (id: string, name: string, price: number) => void
  index: number
}

export default function MenuItem({ item, onAddToCart, index }: MenuItemProps) {
  const [quantity, setQuantity] = useState(0)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    onAddToCart(item.id, item.name, item.price)
    setQuantity(1)
    setIsAdded(true)
  }

  const handleIncrement = () => {
    setQuantity(q => q + 1)
    onAddToCart(item.id, item.name, item.price)
  }

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1)
      onAddToCart(item.id, item.name, item.price)
    } else if (quantity === 1) {
      setQuantity(0)
      setIsAdded(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition"
    >
      {/* Image Placeholder */}
      <div className="w-full h-40 bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-6xl">
        {item.emoji}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold mb-2 text-balance">{item.name}</h3>
        <p className="text-muted text-sm mb-4 line-clamp-1">{item.description}</p>

        {/* Price */}
        <div className="mb-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-secondary">KES {item.price.toLocaleString()}</span>
        </div>

        {/* Add to Cart / Quantity Stepper */}
        {!isAdded ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-2 rounded-lg transition"
          >
            + Add to Cart
          </motion.button>
        ) : (
          <div className="flex items-center justify-between bg-primary/10 rounded-lg p-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleDecrement}
              className="w-8 h-8 flex items-center justify-center hover:bg-primary rounded transition text-primary font-bold"
            >
              −
            </motion.button>
            <span className="font-bold text-primary">{quantity}</span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleIncrement}
              className="w-8 h-8 flex items-center justify-center hover:bg-primary rounded transition text-primary font-bold"
            >
              +
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
