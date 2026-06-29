import React, { useState, useRef, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { 
  ChevronLeft, 
  ChevronRight, 
  Zap, 
  Sparkles, 
  Search, 
  SlidersHorizontal
} from 'lucide-react'
import BrandsSlider from '../components/BrandsSlider'

// Single Product Card Component (jb)
const ProductCard = ({ product, categoryName }) => {
  const whatsappNumber = "919952456785"
  const enquiryMessage = `Hi, I am interested in the *${product.name}* sound/styling upgrade from Thirupathi Car Decors.`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      className="group relative bg-white/[0.02] border border-white/5 hover:border-[#00f0ff]/30 rounded-xl md:rounded-[2rem] overflow-hidden transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] flex flex-col justify-between"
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-transparent to-transparent opacity-80" />
        
        {/* Glow Sparkle Badge */}
        <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-[#00f0ff] text-black p-1.5 md:p-2 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 shadow-[0_0_15px_rgba(0,240,255,0.4)]">
          <Sparkles className="w-3 h-3 md:w-4 md:h-4 fill-current" />
        </div>

        {/* Small Tag Category */}
        <span className="absolute bottom-3 left-4 text-[9px] font-black uppercase tracking-widest text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-1 rounded-sm border border-[#00f0ff]/20">
          {categoryName}
        </span>
      </div>

      {/* Info & Action Button */}
      <div className="p-3 md:p-5 text-center flex flex-col items-center flex-1 justify-between gap-4">
        <h4 className="text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-tight group-hover:text-[#00f0ff] transition-colors line-clamp-2 h-[2rem] md:h-[3rem] flex items-center justify-center">
          {product.name}
        </h4>
        
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 md:py-3.5 bg-white/5 hover:bg-[#00f0ff] hover:text-black text-white text-[8px] md:text-[10px] font-black uppercase tracking-widest rounded-lg md:rounded-xl transition-all border border-white/10 hover:border-transparent active:scale-95 text-center flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
        >
          Enquire Now
        </a>
      </div>
    </motion.div>
  )
}

const Products = () => {
  const [catalogData, setCatalogData] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  
  const gridRef = useRef(null)
  const tabsScrollRef = useRef(null)

  // Fetch product catalog data at runtime
  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        setCatalogData(data)
        if (data.length > 0) {
          setSelectedCategory(data[0].category)
        }
      })
      .catch(err => console.error("Error loading products:", err))
  }, [])

  // Helper function to dynamically load Lucide icons
  const getIcon = (iconName) => {
    const IconComponent = Icons[iconName] || Icons.HelpCircle
    return <IconComponent className="w-4 h-4" />
  }

  // Memoized Search filter logic
  const filteredProducts = useMemo(() => {
    if (catalogData.length === 0) return []
    const currentCatName = selectedCategory || catalogData[0].category
    if (searchQuery.trim() === "") {
      const activeCat = catalogData.find((cat) => cat.category === currentCatName)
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
  }, [catalogData, selectedCategory, searchQuery])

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
  const generalEnquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I want to inquire about premium auto styling and sound upgrades for my car.")}`

  const currentCategoryDisplay = selectedCategory || (catalogData[0] ? catalogData[0].category : "")

  return (
    <div className="page-transition pt-28 md:pt-40 font-sans bg-[#0a0b0e] min-h-screen text-white">
      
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
                    currentCategoryDisplay === cat.category && searchQuery.trim() === ""
                      ? "bg-[#00f0ff] text-black border-[#00f0ff] shadow-lg shadow-[#00f0ff]/10"
                      : "bg-transparent text-gray-400 hover:text-white border-transparent hover:bg-white/5"
                  }`}
                >
                  <span className={currentCategoryDisplay === cat.category && searchQuery.trim() === "" ? "text-black" : "text-[#00f0ff]"}>
                    {getIcon(cat.icon)}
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
                      currentCategoryDisplay === cat.category && searchQuery.trim() === ""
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
                key={currentCategoryDisplay + searchQuery}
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
              Source any custom enclosure, high-end amplifier, or get professional tuning support from Thirupathi Car Decors.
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
