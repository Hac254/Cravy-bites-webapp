'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import MenuItem from './MenuItem'

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: 'burgers' | 'chicken' | 'rice' | 'snacks' | 'drinks'
  emoji: string
}

const MENU_ITEMS: MenuItem[] = [
  // Burgers
  { id: 'burger1', name: 'Cravy Classic Burger', description: 'Beef patty, lettuce, tomato, secret sauce', price: 320, category: 'burgers', emoji: '🍔' },
  { id: 'burger2', name: 'Double Stack', description: 'Double beef, double cheese, caramelized onions', price: 450, category: 'burgers', emoji: '🍔' },
  { id: 'burger3', name: 'Spicy Chicken Burger', description: 'Crispy chicken, jalapeños, sriracha mayo', price: 360, category: 'burgers', emoji: '🌶️' },
  // Chicken
  { id: 'chicken1', name: 'Quarter Chicken + Fries', description: 'Perfectly roasted with golden fries', price: 400, category: 'chicken', emoji: '🍗' },
  { id: 'chicken2', name: 'Crispy Chicken Wings (6 pcs)', description: 'Juicy and crispy wings', price: 380, category: 'chicken', emoji: '🍗' },
  { id: 'chicken3', name: 'Chicken Strips (5 pcs)', description: 'Tender and delicious strips', price: 300, category: 'chicken', emoji: '🍗' },
  // Rice Meals
  { id: 'rice1', name: 'Pilau + Kachumbari', description: 'Aromatic rice with fresh salad', price: 280, category: 'rice', emoji: '🍚' },
  { id: 'rice2', name: 'Chicken Biryani', description: 'Fragrant rice with tender chicken', price: 380, category: 'rice', emoji: '🍚' },
  { id: 'rice3', name: 'Beef Stew + Rice', description: 'Tender beef stew served with rice', price: 300, category: 'rice', emoji: '🍚' },
  // Snacks
  { id: 'snack1', name: 'Fries (Large)', description: 'Crispy golden fries', price: 150, category: 'snacks', emoji: '🍟' },
  { id: 'snack2', name: 'Onion Rings', description: 'Golden and crunchy', price: 120, category: 'snacks', emoji: '🧅' },
  { id: 'snack3', name: 'Samosa (3 pcs)', description: 'Crispy and delicious', price: 100, category: 'snacks', emoji: '🥟' },
  // Drinks
  { id: 'drink1', name: 'Fresh Juice (Mango/Passion)', description: 'Cold and refreshing', price: 100, category: 'drinks', emoji: '🥭' },
  { id: 'drink2', name: 'Soda (300ml)', description: 'Your favorite soda', price: 80, category: 'drinks', emoji: '🥤' },
  { id: 'drink3', name: 'Water', description: 'Pure drinking water', price: 50, category: 'drinks', emoji: '💧' },
]

interface MenuProps {
  onAddToCart: (id: string, name: string, price: number) => void
}

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'burgers', label: 'Burgers' },
  { value: 'chicken', label: 'Chicken' },
  { value: 'rice', label: 'Rice Meals' },
  { value: 'snacks', label: 'Snacks' },
  { value: 'drinks', label: 'Drinks' },
]

export default function Menu({ onAddToCart }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS
    return MENU_ITEMS.filter(item => item.category === activeCategory)
  }, [activeCategory])

  return (
    <section id="menu" className="w-full py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Menu</h2>
          <p className="text-muted text-lg">Fresh, delicious meals made to order</p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map(category => (
            <motion.button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-6 py-2 rounded-full font-medium transition ${
                activeCategory === category.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card hover:bg-card/80 text-foreground'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item, index) => (
            <MenuItem
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
