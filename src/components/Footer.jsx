import React from 'react'
import { Phone, Mail, MapPin, Clock, ChevronRight, Facebook, Instagram, Youtube, ArrowUp, Volume2 } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="bg-[#0a0b0e] pt-20 pb-10 px-6 relative border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1: About & Phone */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <Volume2 className="text-[#00f0ff] w-8 h-8" />
              <span className="text-white text-2xl font-black tracking-tighter uppercase">
                THIRUPATHI <span className="text-[#00f0ff] font-bold">CAR DECORS</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Thirupathi Car Decors is the premier car audio and automotive custom styling hub in Madurai, specializing in high-performance sound setups, damping soundproofing, and custom electronics.
            </p>
            <a href="tel:+919952456785" className="flex items-center gap-5 mt-4 group">
              <div className="w-8 h-8 bg-[#00f0ff] rounded-full flex items-center justify-center text-[#0a0b0e] shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-transform group-hover:scale-110">
                <Phone size={12} fill="currentColor" />
              </div>
              <span className="text-white text-lg font-black tracking-tighter">
                9952456785
              </span>
            </a>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white text-xl font-black uppercase tracking-widest mb-8 border-l-4 border-[#00f0ff] pl-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'Home', link: '/' },
                { name: 'About Us', link: '/about' },
                { name: 'Our Products', link: '/products' },
                { name: 'Our Gallery', link: '/gallery' },
                { name: 'Contact Us', link: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.link}
                    className="group flex items-center gap-2 text-gray-400 hover:text-[#00f0ff] transition-all hover:translate-x-3"
                  >
                    <ChevronRight size={16} className="text-[#00f0ff]" />
                    <span className="font-bold text-sm uppercase tracking-wider">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products Preview */}
          <div>
            <h3 className="text-white text-xl font-black uppercase tracking-widest mb-8 border-l-4 border-[#00f0ff] pl-4">
              Our Showcase
            </h3>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'ANDROID SYSTEM', link: '/products' },
                { name: 'AMPLIFIERS & WOOFERS', link: '/products' },
                { name: 'AMBIENT LIGHTS', link: '/products' },
                { name: 'DAMPING SHEETS', link: '/products' },
                { name: 'View All Upgrades', link: '/products' }
              ].map((prod) => (
                <li key={prod.name}>
                  <a
                    href={prod.link}
                    className="group flex items-center gap-2 text-gray-400 hover:text-[#00f0ff] transition-all hover:translate-x-3"
                  >
                    <ChevronRight size={16} className="text-[#00f0ff]" />
                    <span className="font-bold text-sm uppercase tracking-wider">
                      {prod.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Location & Contact */}
          <div>
            <h3 className="text-white text-xl font-black uppercase tracking-widest mb-8 border-l-4 border-[#00f0ff] pl-4">
              Location & Contact
            </h3>
            <div className="flex flex-col gap-6">
              <a
                href="https://maps.app.goo.gl/RtDkAhpiYd66SM2b9"
                target="_blank"
                rel="noreferrer"
                className="flex gap-4 items-start group"
              >
                <MapPin className="text-[#00f0ff] shrink-0 mt-1" size={20} />
                <div className="text-gray-400 text-sm hover:text-white transition-colors">
                  <p className="font-bold text-white text-xs tracking-wider uppercase mb-1">Main Showroom:</p>
                  <p className="mb-3">Thirupathi Car Decors, Near HP Petrol Bunk, Thanakkankulam, Madurai - 625006</p>
                  <p className="font-bold text-white text-xs tracking-wider uppercase mb-1">Branch Showroom:</p>
                  <p>Near Seethalakshmi School, Thirunagar, Madurai</p>
                </div>
              </a>

              <a
                href="mailto:contact@bassonwheels.com"
                className="flex gap-4 items-center group"
              >
                <Mail className="text-[#00f0ff] shrink-0" size={20} />
                <p className="text-gray-400 text-sm hover:text-white transition-colors">
                  contact@bassonwheels.com
                </p>
              </a>

              <div className="flex gap-4 items-start">
                <Clock className="text-[#00f0ff] shrink-0" size={20} />
                <div className="text-gray-400 text-sm">
                  <p>Mon - Sat: 09:30 AM - 08:30 PM</p>
                  <p>Sunday: 10:00 AM - 05:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} <span className="text-[#00f0ff]">Thirupathi Car Decors</span>. All Rights Reserved.
          </p>
          
          {/* Social Icons */}
          <div className="flex gap-6">
            <a
              href="https://www.facebook.com/share/1NJ7kNxo7g/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-[#00f0ff] text-black hover:bg-white transition flex items-center justify-center"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://www.instagram.com/bassonwheels"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-[#00f0ff] text-black hover:bg-white transition flex items-center justify-center"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://youtube.com/@bassonwheels"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-[#00f0ff] text-black hover:bg-white transition flex items-center justify-center"
              aria-label="YouTube"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-10 right-10 w-12 h-12 bg-[#0055ff] text-white rounded-md flex items-center justify-center hover:bg-[#00f0ff] hover:text-black transition-all z-50 group shadow-2xl"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
      </button>
    </footer>
  )
}

export default Footer
