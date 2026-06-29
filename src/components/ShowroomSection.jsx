import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react'

const ShowroomSection = () => {
  return (
    <section className="bg-[#0a0b0e] pb-24 px-6 relative overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#0055ff]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#00f0ff] font-black tracking-[0.4em] uppercase text-xs mb-4"
          >
            Visit Us
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter"
          >
            OUR PREMIUM <span className="text-[#00f0ff]">SHOWROOMS</span>
          </motion.h2>
        </div>

        {/* Showrooms Side-by-Side Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Main Showroom */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 border border-[#0055ff]/20 p-8 md:p-12 rounded-3xl flex flex-col justify-between group hover:border-[#00f0ff]/50 transition-all duration-300 relative overflow-hidden shadow-2xl"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 bg-[#0055ff]/10 border border-[#0055ff]/30 rounded-2xl flex items-center justify-center text-[#00f0ff] mb-8 group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-500">
                <MapPin size={28} />
              </div>
              <h3 className="text-white text-2xl font-black uppercase mb-4 tracking-wider">
                Main Showroom
              </h3>
              <p className="text-gray-400 leading-relaxed text-base mb-8">
                Thirupathi Car Decors, Near HP Petrol Bunk, Thanakkankulam, Madurai, Tamil Nadu 625006
              </p>

              <div className="space-y-4 border-t border-white/5 pt-6 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-[#00f0ff]" />
                  <span>Mon - Sat: 09:30 AM - 08:30 PM | Sun: 10:00 AM - 05:00 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-[#00f0ff]" />
                  <a href="tel:+919952456785" className="hover:text-white transition-colors">9952456785</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#00f0ff]" />
                  <a href="mailto:contact@bassonwheels.com" className="hover:text-white transition-colors">contact@bassonwheels.com</a>
                </div>
              </div>
            </div>

            <motion.a
              href="https://maps.app.goo.gl/rUkpTe1b5FWjWvvZ9"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              className="mt-8 w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#00f0ff] text-[#0a0b0e] px-8 py-4 font-black uppercase tracking-widest text-xs shadow-xl shadow-[#00f0ff]/10 hover:bg-white transition-all self-start"
            >
              Get Directions
              <Navigation size={14} fill="currentColor" />
            </motion.a>
          </motion.div>

          {/* Card 2: Branch Showroom */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 border border-[#0055ff]/20 p-8 md:p-12 rounded-3xl flex flex-col justify-between group hover:border-[#00f0ff]/50 transition-all duration-300 relative overflow-hidden shadow-2xl"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 bg-[#0055ff]/10 border border-[#0055ff]/30 rounded-2xl flex items-center justify-center text-[#00f0ff] mb-8 group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-500">
                <MapPin size={28} />
              </div>
              <h3 className="text-white text-2xl font-black uppercase mb-4 tracking-wider">
                Thirunagar Branch
              </h3>
              <p className="text-gray-400 leading-relaxed text-base mb-8">
                Thirupathi Car Decors, Near Seethalakshmi School, Thirunagar, Madurai, Tamil Nadu
              </p>

              <div className="space-y-4 border-t border-white/5 pt-6 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-[#00f0ff]" />
                  <span>Mon - Sat: 09:30 AM - 08:30 PM | Sun: 10:00 AM - 05:00 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-[#00f0ff]" />
                  <a href="tel:+919952456785" className="hover:text-white transition-colors">9952456785</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#00f0ff]" />
                  <a href="mailto:contact@bassonwheels.com" className="hover:text-white transition-colors">contact@bassonwheels.com</a>
                </div>
              </div>
            </div>

            <motion.a
              href="https://maps.app.goo.gl/rUkpTe1b5FWjWvvZ9"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              className="mt-8 w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#00f0ff] text-[#0a0b0e] px-8 py-4 font-black uppercase tracking-widest text-xs shadow-xl shadow-[#00f0ff]/10 hover:bg-white transition-all self-start"
            >
              Get Directions
              <Navigation size={14} fill="currentColor" />
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default ShowroomSection
