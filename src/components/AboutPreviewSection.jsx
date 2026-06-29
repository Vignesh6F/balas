import React from 'react'
import { motion } from 'framer-motion'
import { Disc, Award, Settings, Zap } from 'lucide-react'

const AboutPreviewSection = () => {
  const imageUrl = "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=600&auto=format&fit=crop"

  return (
    <section className="bg-[#0a0b0e] px-6 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Image & Experience Badge */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Image Border Wrapper */}
          <div className="relative z-10 overflow-hidden border-2 border-[#0055ff]/40 p-2 bg-[#0a0b0e]">
            <img
              src={imageUrl}
              alt="Car Audio Installation"
              className="w-full h-[600px] object-cover transition-all duration-700"
            />
          </div>

          {/* Badge */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="absolute -bottom-6 -right-6 z-20 bg-[#00f0ff] p-8 shadow-2xl shadow-[#00f0ff]/20"
          >
            <div className="text-[#0a0b0e] text-center">
              <span className="text-5xl font-black block">8+</span>
              <span className="text-xs font-bold uppercase tracking-widest block">
                Years Experience
              </span>
            </div>
          </motion.div>

          {/* Decorative Rotating Border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-10 -left-10 w-40 h-40 border-t-4 border-l-4 border-[#0055ff]/20 rounded-tl-[100px] hidden lg:block"
          />
        </motion.div>

        {/* Right Side: Text & Value Cards */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-[#00f0ff] font-black tracking-[0.3em] uppercase text-sm mb-4">
              Since 2018
            </h4>
            <h2 className="text-white text-4xl md:text-6xl font-black uppercase leading-tight mb-8">
              REVOLUTIONIZING THE WAY YOU <span className="text-[#00f0ff]">LISTEN</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Thirupathi Car Decors is more than just a garage. We are audio enthusiasts who believe every car deserves a soul. From high-end interior damping and acoustics to precision digital sound tuning, we use cutting-edge tools to bring your acoustic dreams to life in Madurai.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-[#0055ff]/10 rounded-lg text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all">
                  <Disc size={24} />
                </div>
                <span className="text-white font-bold tracking-wider">
                  Sound Engineers
                </span>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-[#0055ff]/10 rounded-lg text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all">
                  <Award size={24} />
                </div>
                <span className="text-white font-bold tracking-wider">
                  Quality Guarantee
                </span>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-[#0055ff]/10 rounded-lg text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all">
                  <Settings size={24} />
                </div>
                <span className="text-white font-bold tracking-wider">
                  Precision Tuning
                </span>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-[#0055ff]/10 rounded-lg text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all">
                  <Zap size={24} />
                </div>
                <span className="text-white font-bold tracking-wider">
                  Fast Turnaround
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="/about"
              className="relative overflow-hidden bg-transparent border-2 border-[#00f0ff] text-[#00f0ff] px-12 py-4 font-black uppercase tracking-widest group transition-all duration-300 hover:text-black inline-block"
            >
              <span className="relative z-10">Read Our Story</span>
              <div className="absolute inset-0 bg-[#00f0ff] -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutPreviewSection
