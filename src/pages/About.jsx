import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion'
import { ShieldCheck, Award, Settings, Zap, Target, Eye, Play, Pause, ChevronRight, Clock, Volume2 } from 'lucide-react'
import BrandsSlider from '../components/BrandsSlider'

// 1. Stats Counter Component
const CountUp = ({ value }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) {
      let currentVal = 0
      const targetVal = parseInt(value)
      const increment = targetVal / (2000 / 16)
      const timer = setInterval(() => {
        currentVal += increment
        if (currentVal >= targetVal) {
          setCount(targetVal)
          clearInterval(timer)
        } else {
          setCount(Math.floor(currentVal))
        }
      }, 16)
      return () => clearInterval(timer)
    }
  }, [inView, value])

  return <span ref={ref}>{count}</span>
}

// 2. Video Player Card Component
const VideoCard = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
        setIsPlaying(false)
      } else {
        videoRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative group rounded-[2rem] overflow-hidden border border-white/5 bg-white/[0.02] shadow-2xl aspect-[9/16] max-h-[600px] w-full"
    >
      <video
        ref={videoRef}
        onClick={togglePlay}
        className="w-full h-full object-cover cursor-pointer"
        playsInline
        loop
        preload="metadata"
      >
        <source src={video.src} type="video/mp4" />
      </video>

      {/* Play/Pause Overlay */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px]"
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.4, 1.6], opacity: [0.4, 0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute w-16 h-16 md:w-20 md:h-20 bg-[#00f0ff] rounded-full"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                className="relative z-10 w-14 h-14 md:w-16 md:h-16 bg-[#00f0ff] rounded-full flex items-center justify-center shadow-xl cursor-pointer text-[#0a0b0e]"
                aria-label="Play video"
              >
                <Play size={24} fill="currentColor" className="ml-1" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pause Button */}
      {isPlaying && (
        <button
          onClick={togglePlay}
          className="absolute bottom-6 right-6 z-20 w-10 h-10 bg-black/60 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Pause video"
        >
          <Pause size={18} fill="currentColor" />
        </button>
      )}
    </motion.div>
  )
}

const About = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })
  const parallaxX = useTransform(scrollYProgress, [0, 1], [-200, 200])

  const [activeEthicsCard, setActiveEthicsCard] = useState(null)

  // Ethics Cards Data
  const ethicsCards = [
    {
      id: 'mission',
      title: "Our Mission",
      icon: <Target size={40} />,
      desc: "To revolutionize the automotive decor and sound industry by providing high-fidelity acoustics and custom-engineered cabin design that reflects every owner's personality.",
      color: "#00f0ff",
      bgIcon: "MISSION"
    },
    {
      id: 'vision',
      title: "Our Vision",
      icon: <Eye size={40} />,
      desc: "To become the undisputed leader in luxury car audio customization and acoustic tuning across South India, setting new benchmarks for quality and design.",
      color: "#0055ff",
      bgIcon: "VISION"
    },
    {
      id: 'values',
      title: "Core Values",
      icon: <ShieldCheck size={40} />,
      desc: "Acoustic Excellence, Uncompromising Quality, and Tailor-Made Craftsmanship. We treat every vehicle as a concert hall and every client as family.",
      color: "#ffffff",
      bgIcon: "VALUES"
    }
  ]

  // Stats Data
  const stats = [
    { id: 1, target: "8", label: "YEARS OF SERVICE", icon: <Clock size={32} /> },
    { id: 2, target: "1400", label: "HAPPY AUDIOPHILLS", icon: <Award size={32} /> },
    { id: 3, target: "1000", label: "SYSTEMS INSTALLED", icon: <Settings size={32} /> },
    { id: 4, target: "99", label: "SATISFACTION RATE", suffix: "%", icon: <ShieldCheck size={32} /> }
  ]

  // Short Videos Data
  const videos = [
    { id: 1, src: "/assets/1-BBXUTxiw.mp4" },
    { id: 2, src: "/assets/2-BElS9LSN.mp4" },
    { id: 3, src: "/assets/3-Ck1WOKzJ.mp4" },
    { id: 4, src: "/assets/4-Syx7mvi-.mp4" },
    { id: 5, src: "/assets/5-4hmAQ9DU.mp4" },
    { id: 6, src: "/assets/6-NznDxTum.mp4" }
  ]

  const heroImage = "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop"

  return (
    <div className="page-transition pt-28 md:pt-40 font-sans bg-[#0a0b0e]">
      {/* 1. About Hero Section */}
      <section ref={containerRef} className="bg-[#0a0b0e] py-20 px-6 relative overflow-hidden">
        {/* Parallax Background Text */}
        <motion.div
          style={{ x: parallaxX }}
          className="absolute top-20 left-0 whitespace-nowrap opacity-[0.03] select-none pointer-events-none hidden lg:block"
        >
          <h2 className="text-[18rem] font-black text-white italic uppercase tracking-tighter">
            THIRUPATHI CAR DECORS MADURAI
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          {/* Left Side: Images */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="rounded-[40px] overflow-hidden border-2 border-[#0055ff]/20 p-3 bg-[#0a0b0e]">
                <img
                  src={heroImage}
                  alt="Car Audio Tuning"
                  className="w-full h-[500px] object-cover rounded-[30px] grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Overlapping Detail Image */}
              <motion.div
                initial={{ x: 50, y: 50, opacity: 0 }}
                whileInView={{ x: 0, y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute -bottom-10 -right-6 w-56 h-56 border-8 border-[#0a0b0e] rounded-[30px] overflow-hidden shadow-2xl hidden md:block"
              >
                <img
                  src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=600&auto=format&fit=crop"
                  alt="Detailing"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Bounce Badge */}
              <div className="absolute -top-6 -left-6 bg-[#00f0ff] p-6 rounded-2xl shadow-xl shadow-[#00f0ff]/20 animate-bounce">
                <span className="text-[#0a0b0e] text-4xl font-black block leading-none">8+</span>
                <span className="text-[#0a0b0e] text-[10px] font-bold uppercase tracking-widest block mt-1">
                  Years of Trust
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Text & Progress Indicators */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-[#00f0ff] font-black tracking-[0.4em] uppercase text-xs mb-4">
                Who We Are
              </h4>
              <h2 className="text-white text-4xl md:text-6xl font-black uppercase leading-tight mb-8">
                REDEFINING <span className="text-[#00f0ff]">ACOUSTIC</span> <br /> EXCELLENCE
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-10 border-l-4 border-[#0055ff] pl-6">
                Thirupathi Car Decors isn't just a workshop; it's a sanctuary for car audio lovers. We blend precise soundproofing damping with tailor-made speaker enclosures to convert your vehicle cabin into a live concert stage.
              </p>

              {/* Rating Bars */}
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="group">
                  <div className="flex items-center gap-3 mb-2">
                    <Award size={16} className="text-[#00f0ff] group-hover:scale-110 transition-transform" />
                    <span className="text-white font-black text-sm uppercase tracking-wider">
                      Quality First
                    </span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "95%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-[#00f0ff]"
                    />
                  </div>
                </div>

                <div className="group">
                  <div className="flex items-center gap-3 mb-2">
                    <ShieldCheck size={16} className="text-[#00f0ff] group-hover:scale-110 transition-transform" />
                    <span className="text-white font-black text-sm uppercase tracking-wider">
                      Expert Team
                    </span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "90%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-[#00f0ff]"
                    />
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-6 flex-wrap">
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent border-2 border-[#00f0ff] text-[#00f0ff] px-10 py-4 font-black uppercase tracking-widest text-xs hover:bg-[#00f0ff] hover:text-[#0a0b0e] transition-all"
                >
                  Contact Us
                </motion.a>
                <motion.a
                  href="tel:+919952456785"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#00f0ff] text-[#0a0b0e] px-10 py-4 font-black uppercase tracking-widest text-xs hover:bg-[#0055ff] hover:text-white transition-all"
                >
                  9952456785
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Brands Slider Component */}
      <BrandsSlider />

      {/* 3. About Ethics / Purpose Section */}
      <section className="bg-[#0a0b0e] py-24 px-6 relative overflow-hidden">
        {/* Animated Background Gear icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -right-20 opacity-[0.03] text-white pointer-events-none hidden lg:block"
        >
          <Settings size={600} />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#00f0ff] font-black tracking-[0.4em] uppercase text-xs mb-4"
            >
              Our Foundation
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-white text-4xl md:text-7xl font-black uppercase tracking-tighter italic"
            >
              OUR PURPOSE <span className="text-[#00f0ff]">&amp;</span> <br />
              <span className="not-italic">ETHICS</span>
            </motion.h2>
          </div>

          {/* Ethics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {ethicsCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                onMouseEnter={() => setActiveEthicsCard(card.id)}
                onMouseLeave={() => setActiveEthicsCard(null)}
                className="relative h-[450px] group cursor-pointer"
              >
                <div
                  className={`h-full w-full bg-[#0a0a0a] border border-white/10 rounded-[40px] p-10 flex flex-col justify-between transition-all duration-500 overflow-hidden relative ${
                    activeEthicsCard === card.id
                      ? "border-[#00f0ff]/50 -translate-y-4 shadow-2xl shadow-[#00f0ff]/10"
                      : ""
                  }`}
                >
                  {/* Huge Watermark text */}
                  <span className="absolute -bottom-6 -right-6 text-7xl font-black text-white/[0.02] italic tracking-tighter select-none transition-all group-hover:text-[#00f0ff]/[0.05]">
                    {card.bgIcon}
                  </span>

                  {/* Icon */}
                  <motion.div
                    animate={activeEthicsCard === card.id ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
                    className="w-20 h-20 rounded-3xl flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-black border border-white/5 shadow-inner"
                    style={{ color: card.color }}
                  >
                    {card.icon}
                  </motion.div>

                  {/* Content */}
                  <div>
                    <h3 className="text-white text-3xl font-black uppercase mb-4 tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-gray-400 text-base leading-relaxed mb-6 font-medium">
                      {card.desc}
                    </p>
                    <div className="flex items-center gap-4">
                      <div
                        className="h-1 rounded-full transition-all duration-500"
                        style={{
                          width: activeEthicsCard === card.id ? "100px" : "40px",
                          backgroundColor: card.color
                        }}
                      />
                      {activeEthicsCard === card.id && (
                        <motion.span
                          initial={{ x: -10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="text-white"
                        >
                          <ChevronRight size={20} style={{ color: card.color }} />
                        </motion.span>
                      )}
                    </div>
                  </div>

                  {/* Color Glow Overlay */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 blur-[80px] rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                    style={{ backgroundColor: card.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom tag */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">
              Madurai's Most Trusted Automotive Hub
            </p>
            <div className="flex gap-2 items-center">
              <div className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
              <span className="text-white text-[10px] font-black uppercase tracking-widest">
                Innovation In Every Detail
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. About Stats Counter Section */}
      <section className="bg-[#0a0b0e] py-20 px-6 border-y border-white/5 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-[#00f0ff]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          {/* Rating stars block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-12"
          >
            <span className="text-[#00f0ff] font-extrabold text-3xl select-none">5.0</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#00f0ff"
                  viewBox="0 0 24 24"
                  strokeWidth="1"
                  stroke="#00f0ff"
                  className="w-6 h-6"
                >
                  <path d="M12 17.27L18.18 21 16.54 13.97 22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-400 text-sm select-none ml-3">1,428 reviews</span>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div
                  className="text-6xl md:text-8xl font-black mb-4 transition-all duration-500 group-hover:scale-110"
                  style={{
                    color: "transparent",
                    WebkitTextStroke: "2px #00f0ff",
                    textShadow: "0 0 20px rgba(0, 240, 255, 0.2)"
                  }}
                >
                  <CountUp value={stat.target} />
                  <span style={{ WebkitTextStroke: "2px #00f0ff" }}>
                    {stat.id === 1 || stat.id === 2 ? "+" : stat.suffix || "+"}
                  </span>
                </div>
                <h3 className="text-white text-xs md:text-sm font-black uppercase tracking-[0.3em] leading-tight">
                  {stat.label}
                </h3>
                <div className="w-8 h-1 bg-[#0055ff] mt-4 rounded-full group-hover:w-16 group-hover:bg-[#00f0ff] transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sound Check Diaries Videos Section */}
      <section className="bg-[#0a0b0e] py-16 md:py-28 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[#00f0ff]/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-20">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#00f0ff] font-black tracking-[0.5em] uppercase text-[10px] md:text-xs block mb-4"
            >
              Workshop Chronicles
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter"
            >
              Sound Check <span className="text-[#00f0ff]">Diaries</span>
            </motion.h2>
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {videos.map((vid) => (
              <VideoCard key={vid.id} video={vid} />
            ))}
          </div>

          <div className="mt-20 flex flex-col items-center">
            <div className="h-[1px] w-40 bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6" />
            <p className="text-gray-600 text-[10px] uppercase font-bold tracking-[0.3em]">
              Thirupathi Car Decors Premium Showcase
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
