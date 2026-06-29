import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, PhoneCall } from 'lucide-react'

const CallToActionBanner = () => {
  return (
    <section className="relative h-[500px] md:h-[600px] w-full overflow-hidden flex items-center justify-center font-sans">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 10, ease: "linear" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop"
          alt="Premium Sound Styling Background"
          className="w-full h-full object-cover grayscale-[30%]"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b0e]/90 via-[#0a0b0e]/70 to-[#0055ff]/40 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-[2px] w-12 bg-[#00f0ff]" />
          <span className="text-[#00f0ff] font-black tracking-[0.4em] uppercase text-xs md:text-sm">
            Ready to transform?
          </span>
          <div className="h-[2px] w-12 bg-[#00f0ff]" />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white text-4xl md:text-6xl font-black uppercase leading-tight mb-8"
        >
          EXPERIENCE THE <span className="text-[#00f0ff]">ULTIMATE</span> <br />
          AUDIO TRANSFORMATION
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-sm md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          From high-fidelity digital audio processors to custom sound deadening insulation, our certified experts in Madurai are ready to tune your vehicle for acoustic perfection. Book your slot today!
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* Appointment Button */}
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 240, 255, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#00f0ff] text-[#010100] px-10 py-5 font-black uppercase tracking-widest text-sm flex items-center gap-3 transition-all rounded-sm shadow-xl inline-flex"
          >
            <Calendar size={20} />
            Book Appointment
          </motion.a>

          {/* Call Us Button */}
          <a href="tel:9952456785" className="flex items-center gap-4 text-white hover:text-[#00f0ff] transition-all group">
            <div className="w-14 h-14 rounded-full border-2 border-[#00f0ff] flex items-center justify-center text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-[#010100] transition-all duration-300">
              <PhoneCall size={22} />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
                Quick Contact
              </p>
              <p className="text-xl font-black tracking-tighter">
                9952456785
              </p>
            </div>
          </a>
        </motion.div>
      </div>

      {/* Left Bottom watermark */}
      <div className="absolute -bottom-10 -left-10 opacity-10 hidden xl:block">
        <h3 className="text-[10rem] font-black text-white italic select-none">
          BASSCON
        </h3>
      </div>
    </section>
  )
}

export default CallToActionBanner
