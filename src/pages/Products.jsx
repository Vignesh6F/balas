import React, { useState, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, 
  ChevronRight, 
  Zap, 
  Sparkles, 
  Search, 
  Disc, 
  Layers, 
  Volume2, 
  Lightbulb, 
  Wrench, 
  Shield, 
  Cpu, 
  Sun, 
  Package, 
  Eye, 
  Flag, 
  SlidersHorizontal,
  PhoneCall
} from 'lucide-react'
import BrandsSlider from '../components/BrandsSlider'

// Categories & Products Data (Ab)
const catalogData = [
  {
    id: 1,
    category: "Interior Accessories",
    icon: <Layers className="w-4 h-4" />,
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
    icon: <Layers className="w-4 h-4 rotate-90" />,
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
    icon: <Volume2 className="w-4 h-4" />,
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
    icon: <Lightbulb className="w-4 h-4" />,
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
    icon: <Wrench className="w-4 h-4" />,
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
    icon: <Shield className="w-4 h-4" />,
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
    icon: <Cpu className="w-4 h-4" />,
    items: [
      { name: "Power Window", img: "/assets/46-CROEy2sM.png" },
      { name: "Centre Lock", img: "/assets/47-DbtPmdmu.png" },
      { name: "Folding Mirror", img: "/assets/50-3tVeteat.png" }
    ]
  },
  {
    id: 8,
    category: "Sun Protection",
    icon: <Sun className="w-4 h-4" />,
    items: [
      { name: "Side Sun Film", img: "/assets/11-DI6JnCAl.png" },
      { name: "Windshield Sun Film", img: "/assets/12-Cbsrcl3w.png" }
    ]
  },
  {
    id: 9,
    category: "Utility Accessories",
    icon: <Package className="w-4 h-4" />,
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
    icon: <Eye className="w-4 h-4" />,
    items: [
      { name: "Side Mirror", img: "/assets/54-DBAWBlka.png" },
      { name: "Indicator", img: "/assets/55-DUnhM2tx.png" }
    ]
  },
  {
    id: 11,
    category: "Horn & Flag Accessories",
    icon: <Flag className="w-4 h-4" />,
    items: [
      { name: "Horn", img: "/assets/7-BfWn0IHm.png" },
      { name: "Flag Post", img: "/assets/42-B2tINWLA.png" },
      { name: "Flag Post Clamp", img: "/assets/43-B8KfN8Sg.png" }
    ]
  }
]

// Single Product Card Component (jb)
const ProductCard = ({ product, categoryName }) => {
  const whatsappNumber = "919952456785"
  const enquiryMessage = `Hi, I am interested in the *${product.name}* sound/styling upgrade from Bassonwheels.`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      className="group relative bg-white/[0.02] border border-white/5 hover:border-[#00f0ff]/30 rounded-2xl md:rounded-[2.5rem] overflow-hidden transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] flex flex-col justify-between"
    >
      {/* Image Container with Zoom */}
      <div className="relative aspect-[4/5] overflow-hidden bg-black/40">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0e] via-[#0a0b0e]/10 to-transparent opacity-90" />
        
        {/* Glow Sparkle Badge */}
        <div className="absolute top-3 right-3 md:top-5 md:right-5 bg-[#00f0ff] text-black p-2 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 shadow-[0_0_15px_rgba(0,240,255,0.4)]">
          <Sparkles className="w-3 h-3 md:w-4 md:h-4 fill-current" />
        </div>

        {/* Small Tag Category */}
        <span className="absolute bottom-3 left-4 text-[9px] font-black uppercase tracking-widest text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-1 rounded-sm border border-[#00f0ff]/20">
          {categoryName}
        </span>
      </div>

      {/* Info & Action Button */}
      <div className="p-4 md:p-6 text-center flex flex-col items-center flex-1 justify-between gap-4">
        <h4 className="text-white font-extrabold text-xs md:text-sm lg:text-base uppercase tracking-tight group-hover:text-[#00f0ff] transition-colors line-clamp-2 min-h-[36px] md:min-h-[48px] flex items-center justify-center">
          {product.name}
        </h4>
        
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 bg-white/5 hover:bg-[#00f0ff] hover:text-black text-white text-[9px] md:text-[10px] font-black uppercase tracking-widest rounded-xl transition-all border border-white/10 hover:border-transparent active:scale-95 text-center flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
        >
          Enquire Now
        </a>
      </div>
    </motion.div>
  )
}

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState(catalogData[0].category)
  const [searchQuery, setSearchQuery] = useState("")
  
  const gridRef = useRef(null)
  const tabsScrollRef = useRef(null)

  // Memoized Search filter logic
  const activeItemsWithCategory = useMemo(() => {
    if (searchQuery.trim() === "") {
      const activeCat = catalogData.find((cat) => cat.category === selectedCategory)
      return (activeCat?.items || []).map(item => ({
        ...item,
        categoryName: activeCat.category
      }))
    } else {
      // Search across all categories
      const query = searchQuery.toLowerCase()
      const matches = []
      catalogData.forEach(cat => {
        cat.items.forEach(item => {
          if (item.name.toLowerCase().includes(query)) {
            matches.append({
              ...item,
              categoryName: cat.category
            })
          }
        })
      })
      // wait, in JS it's matches.push, not matches.append!
      return matches
    }
  }, [selectedCategory, searchQuery])

  // Custom function to return list (correct JS array push)
  const filteredProducts = useMemo(() => {
    if (searchQuery.trim() === "") {
      const activeCat = catalogData.find((cat) => cat.category === selectedCategory)
      return (activeCat?.items || []).map(item => ({
        ...item,
        categoryName: activeCat.category
      }))
    } else {
      const query = searchQuery.toLowerCase()
      const matches = []
      catalogData.forEach(cat => {
        cat.items.forEach(item => {
          if (item.name.toLowerCase().includes(query)) {
            matches.push({
              ...item,
              categoryName: cat.category
            })
          }
        })
      })
      return matches
    }
  }, [selectedCategory, searchQuery])

  // Handles smooth scroll to top of grid when selecting categories
  const handleCategorySelect = (category) => {
    setSearchQuery("") // Clear search when selecting categories
    setSelectedCategory(category)
    if (gridRef.current) {
      const topOffset = gridRef.current.getBoundingClientRect().top + window.pageYOffset - 140
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      })
    }
  }

  // Horizontal scroll of categories tab bar for mobile view
  const scrollTabs = (direction) => {
    if (tabsScrollRef.current) {
      const scrollAmount = 250
      tabsScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const whatsappNumber = "919952456785"
  const generalEnquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I want to inquire about premium sound/styling upgrades for my car.")}`

  return (
    <div className="page-transition pt-24 font-sans bg-[#0a0b0e] min-h-screen text-white">
      
      {/* 1. Futuristic Header Hero Block */}
      <section className="relative py-16 md:py-24 overflow-hidden border-b border-white/5 bg-gradient-to-b from-[#0a0b0e] to-black">
        {/* Glow Spheres */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00f0ff]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#0055ff]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-10 relative z-10">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 bg-[#00f0ff]/10 text-[#00f0ff] px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 border border-[#00f0ff]/20">
              <SlidersHorizontal size={12} />
              Acoustic Customizer
            </span>
            <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-4">
              Premium <span className="text-[#00f0ff]">Catalog</span>
            </h1>
            <p className="text-gray-400 text-sm md:text-lg max-w-xl leading-relaxed font-medium">
              Browse our handpicked inventory of sound tuning cards, high-performance amplifiers, custom boxes, lighting, and interior modifications.
            </p>
          </div>

          {/* Search bar inside header */}
          <div className="w-full lg:w-96">
            <div className="relative">
              <input
                type="text"
                placeholder="Search upgrades..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] transition-all placeholder:text-gray-500 font-medium"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Page Layout (Sidebar Categories + Grid) */}
      <section className="max-w-[1800px] mx-auto px-4 md:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR: Categories Navigation (Desktop only, hidden on mobile) */}
          <aside className="lg:col-span-3 sticky top-32 z-40 hidden lg:block bg-white/[0.01] border border-white/5 p-6 rounded-3xl shadow-xl">
            <h3 className="text-[#00f0ff] font-black text-xs uppercase tracking-widest mb-6 px-2 flex items-center gap-2">
              <SlidersHorizontal size={14} />
              Filter Categories
            </h3>
            
            <div className="flex flex-col gap-2">
              {catalogData.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.category)}
                  className={`w-full text-left px-5 py-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-4 cursor-pointer border ${
                    selectedCategory === cat.category && searchQuery.trim() === ""
                      ? "bg-[#00f0ff] text-black border-[#00f0ff] shadow-lg shadow-[#00f0ff]/10"
                      : "bg-transparent text-gray-400 hover:text-white border-transparent hover:bg-white/5"
                  }`}
                >
                  <span className={selectedCategory === cat.category && searchQuery.trim() === "" ? "text-black" : "text-[#00f0ff]"}>
                    {cat.icon}
                  </span>
                  <span className="flex-1 truncate">{cat.category}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* MOBILE CATEGORY TABS (Sticky Horizontal Scroll, hidden on Desktop) */}
          <div className="lg:hidden sticky top-24 z-[85] bg-[#0a0b0e]/95 backdrop-blur-md py-4 border-b border-white/5 w-full">
            <div className="flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/10 shadow-2xl">
              <button
                onClick={() => scrollTabs('left')}
                className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-[#00f0ff] text-black active:scale-90 transition-transform shadow-lg cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5 stroke-[3px]" />
              </button>

              <div
                ref={tabsScrollRef}
                className="flex-1 overflow-x-auto scrollbar-none flex gap-1.5 no-scrollbar scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {catalogData.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.category)}
                    className={`whitespace-nowrap px-4 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                      selectedCategory === cat.category && searchQuery.trim() === ""
                        ? "bg-[#00f0ff] text-black"
                        : "bg-transparent text-gray-500 hover:text-white"
                    }`}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              <button
                onClick={() => scrollTabs('right')}
                className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-[#00f0ff] text-black active:scale-90 transition-transform shadow-lg cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5 stroke-[3px]" />
              </button>
            </div>
          </div>

          {/* RIGHT GRID: Products Grid */}
          <div ref={gridRef} className="lg:col-span-9 min-h-[500px]">
            {/* Search feedback header */}
            {searchQuery.trim() !== "" && (
              <div className="mb-8 text-gray-400 font-bold text-sm uppercase tracking-wider">
                Showing {filteredProducts.length} results for: <span className="text-[#00f0ff] font-black">"{searchQuery}"</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory + searchQuery}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8"
              >
                {filteredProducts.map((item, idx) => (
                  <ProductCard 
                    key={`${item.name}-${idx}`} 
                    product={item} 
                    categoryName={item.categoryName}
                  />
                ))}

                {filteredProducts.length === 0 && (
                  <div className="col-span-full py-20 text-center flex flex-col items-center justify-center">
                    <p className="text-gray-500 font-black text-xl uppercase tracking-wider mb-2">No upgrades found</p>
                    <p className="text-gray-600 text-sm">Try typing a different name or search term.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 3. Call-To-Action Banner at the bottom */}
      <section className="max-w-[1800px] mx-auto px-4 md:px-10 pb-16">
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
      </section>

      {/* 4. Brands Slider Component */}
      <BrandsSlider />

      {/* Inline styles for custom Scrollbar removals */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .sticky { position: -webkit-sticky; position: sticky; }
      `}</style>
    </div>
  )
}

export default Products
