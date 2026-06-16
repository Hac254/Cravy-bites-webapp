'use client'

import { useState, useMemo } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Menu from '@/components/Menu'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import FloatingCartButton from '@/components/FloatingCartButton'

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

export default function Page() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (id: string, name: string, price: number) => {
    setCartItems(prevItems => {
      const existing = prevItems.find(item => item.id === id)
      if (existing) {
        return prevItems.map(item =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prevItems, { id, name, price, quantity: 1 }]
    })
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(prevItems => prevItems.filter(item => item.id !== id))
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      )
    }
  }

  const removeFromCart = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id))
  }

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [cartItems])

  const cartCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }, [cartItems])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <Hero />
      <Menu onAddToCart={addToCart} />
      <About />
      <Contact />
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        cartTotal={cartTotal}
      />
      <FloatingCartButton
        cartCount={cartCount}
        onClick={() => setIsCartOpen(true)}
      />
    </div>
  )
}
