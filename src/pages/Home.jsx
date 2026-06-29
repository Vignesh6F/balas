import React from 'react'
import HeroSlider from '../components/HeroSlider'
import ServicesSection from '../components/ServicesSection'
import AboutPreviewSection from '../components/AboutPreviewSection'
import ProductsShowcaseSection from '../components/ProductsShowcaseSection'
import CallToActionBanner from '../components/CallToActionBanner'
import FeaturesSection from '../components/FeaturesSection'
import ShowroomSection from '../components/ShowroomSection'

const Home = () => {
  return (
    <div className="page-transition">
      {/* 1. Hero Slider Banner */}
      <HeroSlider />

      {/* 2. Services Grid Expertise */}
      <ServicesSection />

      {/* 3. About Us Preview Block */}
      <AboutPreviewSection />

      {/* 4. Products Categories Showcase */}
      <ProductsShowcaseSection />

      {/* 5. Call To Action Banner */}
      <CallToActionBanner />

      {/* 6. Features Grid Section */}
      <FeaturesSection />

      {/* 7. Showroom Location / Contacts Info Map */}
      <ShowroomSection />
    </div>
  )
}

export default Home
