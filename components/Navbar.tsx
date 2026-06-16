'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavbarProps {
  cartCount: number
  onCartClick: () => void
}

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 font-bold text-xl text-primary">
            <span className="text-2xl">🔥</span>
            <span>Cravy Bites</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition">Home</a>
            <a href="#menu" className="text-foreground hover:text-primary transition">Menu</a>
            <a href="#about" className="text-foreground hover:text-primary transition">About</a>
            <a href="#contact" className="text-foreground hover:text-primary transition">Contact</a>
          </div>

          {/* Cart Icon & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-card rounded-lg transition"
              aria-label="Open cart"
            >
              <span className="text-2xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-background text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-card rounded-lg transition"
              aria-label="Toggle menu"
            >
              <span className="text-2xl">{isMobileMenuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border"
            >
              <div className="py-4 space-y-2">
                <a
                  href="#home"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-card rounded-lg transition"
                >
                  Home
                </a>
                <a
                  href="#menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-card rounded-lg transition"
                >
                  Menu
                </a>
                <a
                  href="#about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-card rounded-lg transition"
                >
                  About
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-card rounded-lg transition"
                >
                  Contact
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
