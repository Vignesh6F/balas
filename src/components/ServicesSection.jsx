import React from 'react'
import { motion } from 'framer-motion'
import { Volume2, Disc, Shield } from 'lucide-react'

const services = [
  {
    id: 1,
    title: "CUSTOM AUDIO INSTALLATION",
    desc: "Professional installation of high-fidelity car sound systems, digital signal processors, amplifiers, and component speaker fitments.",
    icon: <Volume2 size={32} />
  },
  {
    id: 2,
    title: "HEAVY BASS & SUBWOOFERS",
    desc: "Custom subwoofer enclosures, deep bass layouts, and sound pressure level tuning, all engineered for maximum acoustic impact on wheels.",
    icon: <Disc size={32} />
  },
  {
    id: 3,
    title: "ACOUSTIC SOUNDPROOFING",
    desc: "Sound deadening damping sheets, panel isolation, and noise reduction treatment to deliver a rattling-free pure listening environment.",
    icon: <Shield size={32} />
  }
]

const ServicesSection = () => {
  return (
    <section className="bg-[#0a0b0e] py-24 px-6 relative overflow-hidden font-sans">
      {/* Decorative Cyan Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#0055ff]/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-[#00f0ff] font-black tracking-[0.2em] uppercase text-sm mb-4 italic">
            Our Expertise
          </h2>
          <h3 className="text-white text-4xl md:text-5xl font-black uppercase">
            Acoustic <span className="text-[#00f0ff]">Services</span>
          </h3>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative group bg-black rounded-[1rem] border border-[#0055ff]/30 p-10 pt-16 text-center shadow-2xl transition-all duration-300 hover:border-[#00f0ff]/50"
            >
              {/* Icon Container */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <div className="w-20 h-20 bg-[#00f0ff] rounded-full flex items-center justify-center text-[#010100] shadow-[0_0_25px_rgba(0,240,255,0.3)] group-hover:scale-110 group-hover:bg-white transition-all duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Text */}
              <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-6 group-hover:text-[#00f0ff] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-medium">
                {service.desc}
              </p>

              {/* Hover line animation */}
              <div className="mt-8 flex justify-center">
                <div className="w-full max-w-[48px] h-1 bg-[#0055ff]/30 rounded-full group-hover:max-w-[96px] group-hover:bg-[#00f0ff] transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
