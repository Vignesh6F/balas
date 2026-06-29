import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Zap, Phone, Sparkles } from 'lucide-react'
import BrandsSlider from '../components/BrandsSlider'

// Categories & Products Data (Ab)
const catalogData = [
  {
    id: 1,
    category: "Interior Accessories",
    items: [
      { name: "Seat Cover", img: "/assets/1-bYWf4HfT.png" },
      { name: "Steering Grip", img: "/assets/19-VdMyP-Rw.png" },
      { name: "Arm Rest", img: "/assets/63-C9q6UM0R.png" },
      { name: "Parcel Tray", img: "/assets/28-GZX5Hwbj.png" },
      { name: "Top LED Light", img: "/assets/29-BHOQOUSC.png" },
      { name: "Ambient Light", img: "/assets/40-CijEyNRW.png" },
      { name: "Damping Sheet", img: "/assets/31-jDl7FtC9.png" },
      { name: "Bonnet Damping", img: "/assets/32-D2W9uR4L.png" }
    ]
  },
  {
    id: 2,
    category: "Car Mats",
    items: [
      { name: "Floor Mat", img: "/assets/2-B6rYHEy6.png" },
      { name: "Noodles Mat", img: "/assets/58-C1E2gkSn.png" },
      { name: "7D Mat", img: "/assets/59-BkKTd6SX.png" },
      { name: "Lamination Mat", img: "/assets/60-De3TX4xl.png" },
      { name: "MLF Mat", img: "/assets/61-BE3AqgQ1.png" },
      { name: "PVC Mat", img: "/assets/62-BhV6iQLA.png" },
      { name: "Dicky Mat", img: "/assets/27-DMaW7wGM.png" }
    ]
  },
  {
    id: 3,
    category: "Infotainment & Audio",
    items: [
      { name: "Android System", img: "/assets/3-CPYZd_nC.png" },
      { name: "Speaker 4”", img: "/assets/20-Dm0AnpGA.png" },
      { name: "Speaker 6”", img: "/assets/21-CVh0ZuSy.png" },
      { name: "Sub Woofer", img: "/assets/22-B7fnB7dr.png" },
      { name: "Amplifier 4 Channel", img: "/assets/23-C_HByag0.png" },
      { name: "Amplifier 2 Channel", img: "/assets/24-lkCI76Pm.png" },
      { name: "Amp Wire Kit", img: "/assets/25-Dkz9lmGX.png" },
      { name: "Tweeters", img: "/assets/41-XqGG7Pp4.png" },
      { name: "Steering Control", img: "/assets/51-CjF5IHjh.png" }
    ]
  },
  {
    id: 4,
    category: "Lighting Accessories",
    items: [
      { name: "LED Bulb", img: "/assets/8-DAuCR8CJ.png" },
      { name: "Fog Lamp Projector", img: "/assets/9-zaKs-zdM.png" },
      { name: "OE Fog Lamp", img: "/assets/10-BqclAnb6.png" },
      { name: "Matrix Light", img: "/assets/44-nWhmag7h.png" },
      { name: "Head Light", img: "/assets/52-Cq7qeQPI.png" },
      { name: "Tail Light", img: "/assets/53-CaG3OyNI.png" }
    ]
  },
  {
    id: 5,
    category: "Exterior Styling",
    items: [
      { name: "Roof Rail", img: "/assets/5-DD8yD6Wm.png" },
      { name: "Spoiler", img: "/assets/6-Bt7-__NV.png" },
      { name: "Door Visor (SL/BL)", img: "/assets/13-mqvDbgl2.png" },
      { name: "Door Side Beading", img: "/assets/14-CLM3q-sk.png" },
      { name: "Window Garnish", img: "/assets/15-C3UGJUOm.png" },
      { name: "Chrome Kit", img: "/assets/16-DnOt6apS.png" },
      { name: "Handle Chrome", img: "/assets/17-D_ggTBBb.png" },
      { name: "Mirror Chrome", img: "/assets/18-C3sLIuJq.png" },
      { name: "Shark Antenna", img: "/assets/38-DgLrGRqI.png" },
      { name: "Wheel Cup", img: "/assets/35-CfIzWfCl.png" },
      { name: "Wiper Plate", img: "/assets/36-c2cgH5H3.png" },
      { name: "Number Plate Garnish", img: "/assets/34-BUy8TF9q.png" },
      { name: "Number Plate Frame", img: "/assets/37-CVaT8D3x.png" },
      { name: "Rear Bumper", img: "/assets/33-Ut66i83q.png" },
      { name: "Alloy Wheels", img: "/assets/45-uJr9hL81.png" }
    ]
  },
  {
    id: 6,
    category: "Safety & Security",
    items: [
      { name: "Dash Camera", img: "/assets/4-CL8uER4y.png" },
      { name: "Reverse Horn", img: "/assets/30-Cs2EscGY.png" },
      { name: "Rat Attack Machine", img: "/assets/39-O4zLp48Z.png" },
      { name: "GPS Tracking", img: "/assets/48-ijEt_PfG.png" }
    ]
  },
  {
    id: 7,
    category: "Electrical & Automation",
    items: [
      { name: "Power Window", img: "/assets/46-CROEy2sM.png" },
      { name: "Centre Lock", img: "/assets/47-DbtPmdmu.png" },
      { name: "Folding Mirror", img: "/assets/50-3tVeteat.png" }
    ]
  },
  {
    id: 8,
    category: "Sun Protection",
    items: [
      { name: "Side Sun Film", img: "/assets/11-DI6JnCAl.png" },
      { name: "Windshield Sun Film", img: "/assets/12-Cbsrcl3w.png" }
    ]
  },
  {
    id: 9,
    category: "Utility Accessories",
    items: [
      { name: "Mud Flap", img: "/assets/26-AwS5FV6S.png" },
      { name: "Luggage Carrier", img: "/assets/49-CNFmzbVo.png" },
      { name: "Body Cover", img: "/assets/56-DKqC2sOI.png" },
      { name: "Foot Patty", img: "/assets/57-Bipio2O4.png" }
    ]
  },
  {
    id: 10,
    category: "Mirrors & Indicators",
    items: [
      { name: "Side Mirror", img: "/assets/54-DBAWBlka.png" },
      { name: "Indicator", img: "/assets/55-DUnhM2tx.png" }
    ]
  },
  {
    id: 11,
    category: "Horn & Flag Accessories",
    items: [
      { name: "Horn", img: "/assets/7-BfWn0IHm.png" },
      { name: "Flag Post", img: "/assets/42-B2tINWLA.png" },
      { name: "Flag Post Clamp", img: "/assets/43-B8KfN8Sg.png" }
    ]
  }
]

// Single Product Card Component (jb)
const ProductCard = ({ product }) => {
  const whatsappNumber = "919952456785"
  const enquiryMessage = `Hi, I am interested in the *${product.name}* sound upgrade from Bassonwheels. Can you share the pricing and availability?`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      className="group bg-[#0d0d0d] border border-white/5 rounded-xl md:rounded-[2rem] overflow-hidden transition-all duration-500 hover:border-[#00f0ff]/30 shadow-xl"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-black/40">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" />
        
        <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-[#00f0ff] text-black p-1.5 md:p-2 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 shadow-[0_0_15px_rgba(0,240,255,0.4)]">
          <Sparkles className="w-3 h-3 md:w-4 md:h-4 fill-current" />
        </div>
      </div>

      <div className="p-3 md:p-5 text-center flex flex-col justify-between min-h-[110px] md:min-h-[140px]">
        <h4 className="text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-tight group-hover:text-[#00f0ff] transition-colors line-clamp-2 flex items-center justify-center flex-1">
          {product.name}
        </h4>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full py-2.5 md:py-3.5 bg-white/5 hover:bg-[#00f0ff] hover:text-black text-white text-[8px] md:text-[10px] font-black uppercase tracking-widest rounded-lg md:rounded-xl transition-all border border-white/10 hover:border-transparent active:scale-95 inline-block text-center"
        >
          Enquire Now
        </a>
      </div>
    </motion.div>
  )
}

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState(catalogData[0].category)
  const gridRef = useRef(null)
  const tabsScrollRef = useRef(null)

  const activeCategory = catalogData.find((cat) => cat.category === selectedCategory)
  const activeItems = activeCategory?.items || []

  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
    if (gridRef.current) {
      const topOffset = gridRef.current.getBoundingClientRect().top + window.pageYOffset - 140
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      })
    }
  }

  const scrollTabs = (direction) => {
    if (tabsScrollRef.current) {
      const scrollAmount = 300
      tabsScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const whatsappNumber = "919952456785"
  const generalEnquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I want to inquire about custom sound systems for my car.")}`

  return (
    <div className="page-transition pt-24 font-sans bg-[#0a0b0e] min-h-screen">
      {/* 1. Page Header */}
      <section className="pt-10 md:py-20 relative overflow-x-hidden w-full">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-[300px] md:w-[700px] h-[300px] md:h-[700px] bg-[#00f0ff]/5 blur-[80px] md:blur-[180px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-10 mb-8 md:mb-14 text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-[#00f0ff] font-black tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[11px] block mb-2"
          >
            Exclusive Automotive Inventory
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-tight"
          >
            Premium <span className="text-[#00f0ff]">Catalog</span>
          </motion.h2>
        </div>

        {/* Sticky Scrollable Category Tab Bar */}
        <div className="sticky top-24 z-[90] bg-[#0a0b0e]/95 backdrop-blur-md py-4 md:py-6 border-b border-white/5 mb-10 md:mb-16">
          <div className="w-full max-w-[96%] xl:max-w-7xl mx-auto">
            <div className="flex items-center gap-1 md:gap-3 bg-white/5 p-1 md:p-2 rounded-full border border-white/10 shadow-2xl">
              <button
                onClick={() => scrollTabs('left')}
                className="shrink-0 w-9 h-9 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#00f0ff] text-black active:scale-90 transition-transform shadow-lg z-10 cursor-pointer hover:bg-white"
                aria-label="Scroll categories left"
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 stroke-[3px]" />
              </button>

              <div
                ref={tabsScrollRef}
                className="flex-1 overflow-x-auto scrollbar-none flex gap-2 no-scrollbar scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {catalogData.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.category)}
                    className={`whitespace-nowrap px-5 md:px-8 py-3 md:py-4 rounded-full text-[9px] md:text-[11px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                      selectedCategory === cat.category
                        ? "bg-[#00f0ff] text-black shadow-lg shadow-[#00f0ff]/20"
                        : "bg-transparent text-gray-500 hover:text-white"
                    }`}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              <button
                onClick={() => scrollTabs('right')}
                className="shrink-0 w-9 h-9 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#00f0ff] text-black active:scale-90 transition-transform shadow-lg z-10 cursor-pointer hover:bg-white"
                aria-label="Scroll categories right"
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 stroke-[3px]" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. Grid of Products */}
        <div ref={gridRef} className="max-w-[1800px] mx-auto px-3 sm:px-6 md:px-10 min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-6 md:gap-8"
            >
              {activeItems.map((item, idx) => (
                <ProductCard key={`${item.name}-${idx}`} product={item} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3. Call-To-Action Banner at the bottom */}
        <div className="max-w-[1800px] mx-auto px-4 md:px-10 mt-20 md:mt-32 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-16 rounded-3xl md:rounded-[4rem] bg-gradient-to-br from-[#111] to-[#000] border border-white/5 flex flex-col lg:flex-row items-center justify-between gap-10 text-center lg:text-left shadow-3xl"
          >
            <div className="flex-grow">
              <div className="inline-flex items-center gap-2 bg-[#00f0ff]/10 text-[#00f0ff] px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                <Zap className="w-4 h-4 animate-pulse fill-current" />
                Fast Response
              </div>
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-tight mb-4">
                Found your <br className="hidden md:block" /> <span className="text-[#00f0ff]">Perfect Sound?</span>
              </h3>
              <p className="text-gray-500 max-w-xl font-medium text-sm md:text-lg">
                Source any custom enclosure, high-end amplifier, or get professional tuning support from Bassonwheels.
              </p>
            </div>
            
            <a
              href={generalEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto bg-[#00f0ff] text-black px-12 py-6 rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-xl shadow-[#00f0ff]/10 active:scale-95 inline-block text-center"
            >
              WhatsApp Specialists
            </a>
          </motion.div>
        </div>
      </section>

      {/* 4. Brands Slider Component */}
      <BrandsSlider />
    </div>
  )
}

export default Products
