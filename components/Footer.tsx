'use client'

export default function Footer() {
  return (
    <footer className="w-full bg-card border-t border-border py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-primary mb-2">
              <span className="text-2xl">🔥</span>
              <span>Cravy Bites</span>
            </div>
            <p className="text-muted">Real Food, Real Fast.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-muted hover:text-primary transition">Home</a></li>
              <li><a href="#menu" className="text-muted hover:text-primary transition">Menu</a></li>
              <li><a href="#about" className="text-muted hover:text-primary transition">About</a></li>
              <li><a href="#contact" className="text-muted hover:text-primary transition">Contact</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <p className="text-muted">Monday – Sunday</p>
            <p className="text-muted">8:00 AM – 9:00 PM</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8 text-center text-muted text-sm">
          <p>© 2025 Cravy Bites. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
