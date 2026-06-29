import React from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, ArrowRight } from 'lucide-react'

const featuredProducts = [
  {
    id: 1,
    category: "Acoustics",
    title: "PREMIUM SPEAKERS",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    category: "Bass Tuning",
    title: "CUSTOM SUBWOOFERS",
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "Infotainment",
    title: "ANDROID SYSTEMS",
    image: "/assets/3-Diqi_M0J.png"
  },
  {
    id: 4,
    category: "Insulation",
    title: "ACOUSTIC DAMPING",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=600&auto=format&fit=crop"
  }
]

const ProductsShowcaseSection = () => {
  return (
    <section className="bg-[#0a0b0e] py-20 px-6 relative font-sans">
      {/* Title block */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-end gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-[#00f0ff] font-black tracking-widest uppercase text-xs mb-3">
              Thirupathi Car Decors Showcase
            </h4>
            <h2 className="text-white text-4xl md:text-6xl font-black uppercase leading-none">
              PREMIUM CAR STYLING <span className="text-[#00f0ff]">THIRUPATHI CAR</span> DECORS
            </h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 text-sm md:text-base leading-relaxed lg:max-w-md lg:ml-auto"
          >
            Premium multi-branded car audio and auto customization parts with expert soundproofing and speaker tuning.
          </motion.p>
        </div>
      </div>

      {/* Grid of featured products */}
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {featuredProducts.map((prod, index) => (
          <motion.div
            key={prod.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden aspect-[4/3]">
              <img
                src={prod.image}
                alt={prod.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
              />
            </div>
            
            <div className="bg-white p-8 group-hover:bg-[#00f0ff] transition-colors duration-300">
              <span className="text-[#0055ff] text-xs font-bold uppercase tracking-widest block mb-2 group-hover:text-[#0a0b0e]">
                {prod.category}
              </span>
              <h3 className="text-[#0a0b0e] text-xl md:text-2xl font-black uppercase">
                {prod.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer link block */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 border-t border-white/10 pt-10">
        <div>
          <p className="text-gray-500 text-sm mb-2 font-medium">
            Explore more custom modifications and high-fidelity sound upgrades.
          </p>
          <a
            href="/about"
            className="text-[#00f0ff] font-black flex items-center gap-2 group hover:underline underline-offset-4"
          >
            Explore our company
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        
        <a href="/products">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#00f0ff] text-[#0a0b0e] px-10 py-4 font-black uppercase tracking-tighter text-sm flex items-center gap-2 hover:bg-white transition-all shadow-xl shadow-[#00f0ff]/10"
          >
            Explore Catalog
            <ArrowRight size={18} />
          </motion.button>
        </a>
      </div>
    </section>
  )
}

export default ProductsShowcaseSection
