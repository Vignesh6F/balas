import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Youtube, Instagram, Facebook } from 'lucide-react'

const sliderData = [
  {
    id: 1,
    title: "High-End Audio Systems",
    desc: "Custom digital sound processors, amplifiers, and high-fidelity speaker systems for crystal clear acoustics inside your cockpit.",
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Heavy Custom Subwoofers",
    desc: "Surgically engineered custom enclosure fabrications that deliver deep, bone-rattling bass on wheels.",
    image: "/assets/2-iVOU_V0t.png"
  },
  {
    id: 3,
    title: "Car Customization & Decor",
    desc: "Explore a wide range of premium automotive accessories, seat covers, and ambient light styling.",
    image: "/assets/1-oe8P_0aw.jpg"
  },
  {
    id: 4,
    title: "Acoustic Damping & Tuning",
    desc: "Premium sound deadening sheets and professional door insulation for the ultimate noise reduction and audio isolation.",
    image: "/assets/4-vipxVFB3.jpg"
  }
]

const HeroSlider = () => {
  const [current, setCurrent] = useState(0)

  const handleNext = () => {
    setCurrent((prev) => (prev === sliderData.length - 1 ? 0 : prev + 1))
  }

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? sliderData.length - 1 : prev - 1))
  }

  useEffect(() => {
    const timer = setInterval(handleNext, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative h-[65vh] md:h-screen w-full bg-[#0a0b0e] overflow-hidden font-sans">
      {/* Background Image / Video Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src={sliderData[current].image}
            alt="Thirupathi Car Decors Audio Slider"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90" />
        </motion.div>
      </AnimatePresence>

      {/* Left Social Links column */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-8">
        <div className="flex flex-col gap-6 text-gray-400">

          <a
            href="https://youtube.com/@bassonwheels"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00f0ff] cursor-pointer transition-colors"
            aria-label="YouTube"
          >
            <Youtube size={18} />
          </a>
          <a
            href="https://www.instagram.com/bassonwheels"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00f0ff] cursor-pointer transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://www.facebook.com/share/1NJ7kNxo7g/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00f0ff] cursor-pointer transition-colors"
            aria-label="Facebook"
          >
            <Facebook size={18} />
          </a>
        </div>
        <div className="h-20 w-[1px] bg-[#0055ff]/50 my-2" />
        <p
          className="text-xs font-bold tracking-[0.3em] text-white uppercase origin-center rotate-180"
          style={{ writingMode: "vertical-rl" }}
        >
          FOLLOW US
        </p>
      </div>

      {/* Main Text Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center items-center text-center pt-24 md:pt-32">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white leading-tight tracking-tight uppercase max-w-[1500px] mx-auto">
                {sliderData[current].title.includes("&") ? (
                  sliderData[current].title.split("&").map((part, index) => (
                    <span
                      key={index}
                      className={index === 1 ? "block text-[#00f0ff]" : "block"}
                    >
                      {index === 1 ? `& ${part}` : part}
                    </span>
                  ))
                ) : (
                  <span className="block">{sliderData[current].title}</span>
                )}
              </h1>
              <p className="mt-4 md:mt-8 text-gray-300 text-sm md:text-lg leading-relaxed max-w-2xl mx-auto font-medium">
                {sliderData[current].desc}
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 md:mt-12 bg-[#00f0ff] text-[#0a0b0e] px-8 md:px-14 py-3.5 md:py-4 font-black uppercase tracking-widest text-xs md:text-sm hover:bg-white transition-all shadow-[0_10px_30px_rgba(0,240,255,0.3)] inline-block"
              >
                APPOINTMENT
              </motion.a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right Navigation Numbers */}
      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col gap-6">
        {sliderData.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrent(index)}
            className={`text-sm md:text-lg font-bold transition-all ${
              current === index
                ? "text-[#00f0ff] scale-150"
                : "text-white/30 hover:text-white"
            }`}
          >
            0{slide.id}
          </button>
        ))}
      </div>

      {/* Bottom Slider Nav Arrows */}
      <div className="absolute bottom-8 right-1/2 translate-x-1/2 md:translate-x-0 md:right-12 z-20 flex gap-4">
        <button
          onClick={handlePrev}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#00f0ff] hover:text-[#0a0b0e] transition-all bg-black/30 backdrop-blur-sm"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#00f0ff] hover:text-[#0a0b0e] transition-all bg-black/30 backdrop-blur-sm"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  )
}

export default HeroSlider
