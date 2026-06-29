import React from 'react'
import { motion } from 'framer-motion'
import { Disc, Layers, Heart, Tag, Sliders, Headphones } from 'lucide-react'

const featuresLeft = [
  {
    id: 1,
    title: "Premium Acoustics",
    desc: "We source only premium grade component speakers and high-performance sound processors from global brands.",
    icon: <Disc size={28} />
  },
  {
    id: 2,
    title: "Acoustic Damping",
    desc: "Professional damping sheets to reduce road vibration and isolate internal sound frequencies.",
    icon: <Layers size={28} />
  },
  {
    id: 3,
    title: "Satisfaction Guaranteed",
    desc: "We tune and engineer the acoustics until the audio curve matches your exact liking and style.",
    icon: <Heart size={28} />
  }
]

const featuresRight = [
  {
    id: 4,
    title: "Competitive Pricing",
    desc: "Get high-end luxury car audio installations and styling upgrades at highly competitive prices.",
    icon: <Tag size={28} />
  },
  {
    id: 5,
    title: "Custom Enclosures",
    desc: "Tailor-made subwoofer box fabrication matching your car trunk's styling and sound volume needs.",
    icon: <Sliders size={28} />
  },
  {
    id: 6,
    title: "Lifetime Support",
    desc: "Dedicated post-service technical tuning support for all sound systems and amplifiers installed.",
    icon: <Headphones size={28} />
  }
]

const FeaturesSection = () => {
  const centerImage = "/assets/2-BDjOLWz_.png"

  return (
    <section className="bg-[#0a0b0e] py-24 px-6 overflow-hidden relative font-sans">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.h4
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#00f0ff] font-black tracking-[0.4em] uppercase text-xs mb-4"
        >
          Our Features
        </motion.h4>
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter"
        >
          What We <span className="text-[#00f0ff]">Provide</span>
        </motion.h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Features 1-3 */}
        <div className="lg:col-span-4 flex flex-col gap-10">
          {featuresLeft.map((feat, index) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex items-start gap-6 group lg:flex-row-reverse lg:text-right"
            >
              <div className="p-4 bg-[#0055ff]/10 text-[#00f0ff] rounded-2xl border border-[#0055ff]/30 group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-300 shadow-lg shadow-[#00f0ff]/5 shrink-0">
                {feat.icon}
              </div>
              <div>
                <h3 className="text-white text-xl font-black uppercase mb-2 group-hover:text-[#00f0ff] transition-colors">
                  {feat.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Column: Rotating Dash Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-4 flex justify-center py-10"
        >
          <div className="relative">
            <img
              src={centerImage}
              alt="Premium car speaker and automotive parts"
              loading="lazy"
              className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-[#0055ff]/20 p-2 shadow-[0_0_50px_rgba(0,85,255,0.2)]"
            />
            {/* Spinning Dashed Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border-2 border-dashed border-[#00f0ff]/30 rounded-full pointer-events-none"
            />
          </div>
        </motion.div>

        {/* Right Column: Features 4-6 */}
        <div className="lg:col-span-4 flex flex-col gap-10">
          {featuresRight.map((feat, index) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex items-start gap-6 group text-left"
            >
              <div className="p-4 bg-[#0055ff]/10 text-[#00f0ff] rounded-2xl border border-[#0055ff]/30 group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-300 shadow-lg shadow-[#00f0ff]/5 shrink-0">
                {feat.icon}
              </div>
              <div>
                <h3 className="text-white text-xl font-black uppercase mb-2 group-hover:text-[#00f0ff] transition-colors">
                  {feat.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Blue bottom glow */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-full max-w-4xl h-40 bg-[#0055ff]/10 blur-[100px] rounded-full pointer-events-none" />
    </section>
  )
}

export default FeaturesSection
