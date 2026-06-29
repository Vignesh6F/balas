import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Volume2 } from 'lucide-react'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Our Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' }
  ]

  return (
    <header className="fixed w-full z-[100] font-sans">
      {/* Top Banner Contact Information */}
      <div className="bg-black/90 backdrop-blur-sm border-b border-[#0055ff]/20 py-3 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12">
          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[#0055ff]/50 flex items-center justify-center bg-gradient-to-t from-[#0055ff]/20 to-transparent">
              <Mail size={16} className="text-[#00f0ff]" />
            </div>
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">
              contact@bassonwheels.com
            </span>
          </div>
          
          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[#0055ff]/50 flex items-center justify-center bg-gradient-to-t from-[#0055ff]/20 to-transparent">
              <MapPin size={16} className="text-[#00f0ff]" />
            </div>
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">
              Thanakkankulam, Madurai
            </span>
          </div>

          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[#0055ff]/50 flex items-center justify-center bg-gradient-to-t from-[#0055ff]/20 to-transparent">
              <Clock size={16} className="text-[#00f0ff]" />
            </div>
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">
              Mon - Sat: <span className="text-[#00f0ff]">09:30 AM - 08:30 PM</span> | Sunday: <span className="text-[#00f0ff]">10:00 AM - 05:00 PM</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Header / Nav */}
      <div className="bg-[#0a0b0e]/95 backdrop-blur-md border-b border-[#0055ff]/50 relative z-[110]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-24 flex items-center justify-between">
          
          {/* Logo Area: Text-based logo for Thirupathi Car Decors */}
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2 group">
              <Volume2 className="text-[#00f0ff] w-8 h-8 group-hover:scale-110 transition-transform" />
              <span className="text-white text-2xl font-black tracking-tighter uppercase">
                THIRUPATHI <span className="text-[#00f0ff] font-bold">CAR DECORS</span>
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white font-bold text-sm uppercase hover:text-[#00f0ff] transition-all tracking-wider"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Contact & Mobile Hamburger */}
          <div className="flex items-center gap-6">
            <a
              href="tel:9952456785"
              className="hidden sm:flex items-center gap-3 group"
            >
              <div className="p-2.5 bg-[#00f0ff] rounded-full text-[#0a0b0e] group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <Phone size={18} fill="currentColor" />
              </div>
              <span className="text-white font-black text-lg tracking-wider">
                9952456785
              </span>
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 focus:outline-none bg-[#0055ff]/20 rounded-lg border border-[#0055ff]/40 p-2"
              aria-label="Toggle navigation menu"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="w-6 h-0.5 bg-[#00f0ff] rounded-full"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-6 h-0.5 bg-[#00f0ff] rounded-full"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="w-6 h-0.5 bg-[#00f0ff] rounded-full"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-24 left-0 w-full bg-[#0a0b0e] border-b border-[#0055ff]/40 xl:hidden z-[105] shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-white text-2xl font-black uppercase border-l-4 border-transparent hover:border-[#00f0ff] pl-4 hover:text-[#00f0ff] transition-all"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="mt-4 pt-6 border-t border-white/10 flex flex-col gap-4 text-gray-400 text-sm">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#00f0ff]" />
                  <span>contact@bassonwheels.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-[#00f0ff]" />
                  <span>Madurai, Tamil Nadu</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
