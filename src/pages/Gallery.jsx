import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'

const galleryImages = [
  {
    "id": 1,
    "src": "/assets/1-Dpal0BQb.png",
    "title": "Custom Leather Seat Covers"
  },
  {
    "id": 2,
    "src": "/assets/2-DRubvVLt.png",
    "title": "Premium 7D Floor Mats"
  },
  {
    "id": 3,
    "src": "/assets/3-DBPyuzSt.png",
    "title": "Android Infotainment Upgrade"
  },
  {
    "id": 4,
    "src": "/assets/4-ChoWzcGa.png",
    "title": "Front & Rear Dash Camera Fitment"
  },
  {
    "id": 5,
    "src": "/assets/5-CV9AZrH_.png",
    "title": "Side Window Sun Film"
  },
  {
    "id": 7,
    "src": "/assets/7-wsM9wK87.png",
    "title": "Premium Dual Tone Horn Installation"
  },
  {
    "id": 8,
    "src": "/assets/8-D4rCFdfl.png",
    "title": "High-End LED Headlight Upgrade"
  },
  {
    "id": 10,
    "src": "/assets/10-DugiFrG3.png",
    "title": "Fog Lamp Projector Fitment"
  },
  {
    "id": 12,
    "src": "/assets/12-D1lO8Gyj.png",
    "title": "Windshield Protective Film"
  },
  {
    "id": 13,
    "src": "/assets/13-BbsH8YX5.png",
    "title": "Door Side Visors (SL/BL)"
  },
  {
    "id": 14,
    "src": "/assets/14-DJKYkmrd.png",
    "title": "Side Beading Protection"
  },
  {
    "id": 15,
    "src": "/assets/15-DypylNuo.png",
    "title": "Window Garnish Chrome Fitment"
  },
  {
    "id": 16,
    "src": "/assets/16-Ce827wVm.png",
    "title": "Full Chrome Accessories Kit"
  },
  {
    "id": 17,
    "src": "/assets/17-lj9arveR.png",
    "title": "Project #17"
  },
  {
    "id": 18,
    "src": "/assets/18-BqEs4p7-.png",
    "title": "Project #18"
  },
  {
    "id": 19,
    "src": "/assets/19-ChYc24-E.png",
    "title": "Project #19"
  },
  {
    "id": 20,
    "src": "/assets/20-DgqWHXdQ.png",
    "title": "Premium Speakers Installation"
  },
  {
    "id": 23,
    "src": "/assets/23-EiK8jHdS.png",
    "title": "Project #23"
  },
  {
    "id": 24,
    "src": "/assets/24-KFgf7yqp.png",
    "title": "Project #24"
  },
  {
    "id": 25,
    "src": "/assets/25-UcBEz3E5.png",
    "title": "Project #25"
  },
  {
    "id": 26,
    "src": "/assets/26-BK2T3CJb.png",
    "title": "OE Mud Flaps Set"
  },
  {
    "id": 27,
    "src": "/assets/27-gyIlYzmS.png",
    "title": "Project #27"
  },
  {
    "id": 30,
    "src": "/assets/30-CY6UMqZF.png",
    "title": "Reverse Parking Horn"
  },
  {
    "id": 31,
    "src": "/assets/31-CWXOxJ1-.png",
    "title": "Project #31"
  },
  {
    "id": 32,
    "src": "/assets/32-dB1ZfmTM.png",
    "title": "Project #32"
  },
  {
    "id": 33,
    "src": "/assets/33-DDWc774z.png",
    "title": "Rear Bumper Guard Fitment"
  },
  {
    "id": 34,
    "src": "/assets/34-ATW6KQdF.png",
    "title": "Project #34"
  },
  {
    "id": 35,
    "src": "/assets/35-QEGDMoxK.png",
    "title": "Project #35"
  },
  {
    "id": 38,
    "src": "/assets/38-DQdysJoW.png",
    "title": "Shark Fin Antenna Installation"
  },
  {
    "id": 40,
    "src": "/assets/40-Cc_14w9L.png",
    "title": "Multi-Color Ambient Lighting"
  },
  {
    "id": 41,
    "src": "/assets/41-BaH-Uvdj.png",
    "title": "Project #41"
  },
  {
    "id": 42,
    "src": "/assets/42-Drw44yqM.png",
    "title": "Project #42"
  },
  {
    "id": 43,
    "src": "/assets/43-ZQ6JT_dS.png",
    "title": "Project #43"
  },
  {
    "id": 44,
    "src": "/assets/44-DTo43ccR.png",
    "title": "Matrix LED Indicator Strip"
  },
  {
    "id": 45,
    "src": "/assets/45-CCyU_l5r.png",
    "title": "Sports Alloy Wheels Fitment"
  },
  {
    "id": 46,
    "src": "/assets/46-DxmpdwUB.png",
    "title": "Power Window Automation Kit"
  },
  {
    "id": 47,
    "src": "/assets/47-CZ-18oEB.png",
    "title": "Central Door Locking System"
  },
  {
    "id": 48,
    "src": "/assets/48-uZ2r7UE8.png",
    "title": "Project #48"
  },
  {
    "id": 49,
    "src": "/assets/49-K4j027z4.png",
    "title": "Heavy Duty Luggage Carrier"
  },
  {
    "id": 50,
    "src": "/assets/50-BvO4UYo0.png",
    "title": "Automatic Folding Side Mirrors"
  }
]

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const openLightbox = (index) => {
    setLightboxIndex(index)
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
  }

  const nextImage = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))
  }

  const prevImage = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))
  }

  return (
    <div className="page-transition pt-24 font-sans bg-[#0a0b0e] min-h-screen">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#00f0ff]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-20">
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#00f0ff] font-black tracking-[0.4em] uppercase text-xs mb-4"
          >
            Showcase
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter"
          >
            OUR RECENT <span className="text-[#00f0ff]">WORK</span>
          </motion.h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-[2px] w-12 bg-[#0055ff]" />
            <Camera className="text-[#00f0ff]" size={20} />
            <div className="h-[2px] w-12 bg-[#0055ff]" />
          </div>
        </div>

        {/* Gallery Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              onClick={() => openLightbox(index)}
              className="relative mb-6 block group overflow-hidden rounded-2xl break-inside-avoid border border-white/10 cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-[#00f0ff]/5 transition-all"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-auto object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                loading="lazy"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0e] via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <div className="transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[#00f0ff] font-black uppercase text-xs tracking-widest mb-2">
                    View Project
                  </p>
                  <h3 className="text-white text-xl font-black uppercase tracking-tighter">
                    {img.title}
                  </h3>
                </div>
                
                {/* Maximize Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[#00f0ff] rounded-full flex items-center justify-center text-[#010100] scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                  <Maximize2 size={24} strokeWidth={3} />
                </div>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#00f0ff]/30 rounded-2xl transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Footer Instagram Button */}
        <div className="mt-16 text-center pb-20">
          <motion.a
            href="https://www.instagram.com/bassonwheels"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border border-[#0055ff] text-gray-400 px-12 py-4 font-black uppercase tracking-widest text-xs hover:border-[#00f0ff] hover:text-[#00f0ff] transition-all inline-block"
          >
            Follow Us On Instagram
          </motion.a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[200] bg-black/95 flex flex-col items-center justify-center p-4 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            {/* Left Nav Arrow */}
            <button
              onClick={prevImage}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 p-4 rounded-full transition-colors cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[80vh] flex flex-col items-center gap-4"
            >
              <img
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg border border-white/10"
              />
              <div className="text-center">
                <span className="text-[#00f0ff] text-xs font-black uppercase tracking-widest block mb-1">
                  Project {lightboxIndex + 1} of {galleryImages.length}
                </span>
                <h3 className="text-white text-xl font-black uppercase tracking-tight">
                  {galleryImages[lightboxIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Right Nav Arrow */}
            <button
              onClick={nextImage}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 p-4 rounded-full transition-colors cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
