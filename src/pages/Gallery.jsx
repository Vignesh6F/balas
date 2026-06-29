import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'

const Gallery = () => {
  const [galleryImages, setGalleryImages] = useState([])
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useEffect(() => {
    fetch('/gallery.json')
      .then(res => res.json())
      .then(data => setGalleryImages(data))
      .catch(err => console.error("Error loading gallery:", err))
  }, [])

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
    <div className="page-transition pt-28 md:pt-40 font-sans bg-[#0a0b0e] min-h-screen">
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
        {lightboxIndex !== null && galleryImages[lightboxIndex] && (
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
