import React from 'react'

const brands = [
  { id: 1, img: "/assets/1-BM0w-DcB.png", name: "Brand 1" },
  { id: 2, img: "/assets/2-N7LVQvQ1.png", name: "Brand 2" },
  { id: 3, img: "/assets/3-B_UZUv5E.png", name: "Brand 3" },
  { id: 4, img: "/assets/4-Cwn24WbE.png", name: "Brand 4" },
  { id: 5, img: "/assets/5-CePxLiur.png", name: "Brand 5" },
  { id: 6, img: "/assets/6-DiopXTD9.png", name: "Brand 6" },
  { id: 7, img: "/assets/7-B1UlWk5H.png", name: "Brand 7" },
  { id: 8, img: "/assets/8-BRq7_3a9.png", name: "Brand 8" },
  { id: 9, img: "/assets/9-CviJ0MwZ.png", name: "Brand 9" },
  { id: 10, img: "/assets/10-OYgBGic9.png", name: "Brand 10" },
  { id: 11, img: "/assets/11-BF_Mj5b0.png", name: "Brand 11" },
  { id: 12, img: "/assets/12-DsqoCg2Z.png", name: "Brand 12" },
  { id: 13, img: "/assets/13-B2bZ_YX2.png", name: "Brand 13" }
]

const BrandsSlider = () => {
  return (
    <section className="bg-[#0a0b0e] py-20 border-y border-white/5 relative overflow-hidden font-sans w-full">
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] select-none pointer-events-none">
        <h2 className="text-[10rem] md:text-[18rem] font-black text-white uppercase tracking-tighter">
          PARTNERS
        </h2>
      </div>

      <div className="w-full px-4 md:px-10 relative z-10">
        {/* Title */}
        <div className="text-center mb-10 relative">
          <h4 className="text-[#00f0ff] font-black tracking-[0.4em] uppercase text-[10px] mb-3">
            Authorized Partners
          </h4>
          <h2 className="text-white text-3xl md:text-5xl font-black uppercase tracking-tighter">
            TRUSTED BY <span className="text-[#00f0ff]">GLOBAL BRANDS</span>
          </h2>
        </div>

        {/* Infinite Scrolling Marquee */}
        <div className="relative w-full overflow-hidden py-10 flex">
          <div className="flex gap-8 animate-marquee whitespace-nowrap min-w-full">
            {brands.concat(brands).map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className="inline-flex shrink-0 w-44 md:w-56 h-28 items-center justify-center bg-white/5 border border-white/10 rounded-2xl p-4 transition-all duration-500 hover:border-[#00f0ff]/50 group"
              >
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="max-h-full max-w-full object-contain filter grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Divider */}
      <div className="mt-10 flex justify-center">
        <div className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/30 to-transparent" />
      </div>

      {/* Tailwind custom marquee style injected directly */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}

export default BrandsSlider
