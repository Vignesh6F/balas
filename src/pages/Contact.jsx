import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Inquiry',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Construct pre-filled WhatsApp message URL
    const whatsappNumber = "919952456785"
    const text = `*New Inquiry from Thirupathi Car Decors Website*

*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Service:* ${formData.service}
*Message:* ${formData.message}`

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, '_blank')
  }

  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4877.446142073373!2d78.03757097586269!3d9.882408175045322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00cf00592f020b%3A0x58e993a25e69fff3!2sCity%20Car%20Decors-Best%20Auto%20accessories%20Shop%20in%20Madurai%20%7C%20Multi%20Branded%20Car%20Accessories%20in%20Madurai%20%7C%20Auto%20Accessories%20Madurai!5e1!3m2!1sen!2sin!4v1774869380162!5m2!1sen!2sin"

  return (
    <div className="page-transition pt-28 md:pt-40 font-sans bg-[#0a0b0e] min-h-screen">
      {/* 1. Contact Form & Info (ng) */}
      <section className="bg-[#0a0b0e] pt-10 pb-16 px-6 relative overflow-hidden w-full">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0055ff]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00f0ff]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-20">
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-[#00f0ff] font-black tracking-[0.4em] uppercase text-xs mb-4"
            >
              Get In Touch
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="text-white text-4xl md:text-7xl font-black uppercase tracking-tighter"
            >
              Reach Our <span className="text-[#00f0ff]">Experts</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl shadow-black"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-gray-400 text-xs font-bold uppercase tracking-widest ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter Your Name"
                      onChange={handleChange}
                      className="bg-[#0a0b0e] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00f0ff] transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="text-gray-400 text-xs font-bold uppercase tracking-widest ml-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Enter Your Mobile Number"
                      onChange={handleChange}
                      className="bg-[#0a0b0e] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00f0ff] transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-gray-400 text-xs font-bold uppercase tracking-widest ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="example@mail.com"
                    onChange={handleChange}
                    className="bg-[#0a0b0e] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00f0ff] transition-all"
                  />
                </div>

                {/* Service Dropdown */}
                <div className="flex flex-col gap-2">
                  <label className="text-gray-400 text-xs font-bold uppercase tracking-widest ml-1">
                    Select Service
                  </label>
                  <div className="relative">
                    <select
                      name="service"
                      onChange={handleChange}
                      className="w-full bg-[#0a0b0e] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00f0ff] appearance-none"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Audio Systems">Audio & sound upgrades</option>
                      <option value="Acoustic Damping">Acoustic deadening</option>
                      <option value="Custom Enclosures">Custom Enclosure building</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      ▼
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-gray-400 text-xs font-bold uppercase tracking-widest ml-1">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder="Tell us about your audio tuning or styling requirements..."
                    onChange={handleChange}
                    className="bg-[#0a0b0e] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00f0ff] transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-[#00f0ff] text-[#0a0b0e] py-5 rounded-xl font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl shadow-[#00f0ff]/10 cursor-pointer"
                >
                  Send Message
                  <Send size={18} />
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Details List */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-10 lg:pl-5 lg:mt-10"
            >
              {/* Card 1: Showroom */}
              <div className="group flex gap-6">
                <div className="w-16 h-16 shrink-0 bg-[#0055ff]/10 border border-[#0055ff]/30 rounded-2xl flex items-center justify-center text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-500">
                  <MapPin size={32} />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black uppercase mb-2 tracking-wider">
                    Our Showrooms
                  </h3>
                  <div className="text-gray-400 text-sm leading-relaxed max-w-sm">
                    <p className="font-bold text-[#00f0ff] text-xs uppercase tracking-wider mb-0.5">Main Showroom:</p>
                    <p className="mb-2">Thirupathi Car Decors, Near HP Petrol Bunk, Thanakkankulam, Madurai - 625006</p>
                    <p className="font-bold text-[#00f0ff] text-xs uppercase tracking-wider mb-0.5">Branch Showroom:</p>
                    <p>Near Seethalakshmi School, Thirunagar, Madurai</p>
                  </div>
                </div>
              </div>

              {/* Card 2: Call */}
              <div className="group flex gap-6">
                <div className="w-16 h-16 shrink-0 bg-[#0055ff]/10 border border-[#0055ff]/30 rounded-2xl flex items-center justify-center text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-500">
                  <Phone size={32} />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black uppercase mb-2 tracking-wider">
                    Call Directly
                  </h3>
                  <a
                    href="tel:+919952456785"
                    className="block text-[#00f0ff] text-3xl font-black tracking-tighter hover:text-white transition-all"
                  >
                    9952456785
                  </a>
                </div>
              </div>

              {/* Card 3: Email */}
              <div className="group flex gap-6">
                <div className="w-16 h-16 shrink-0 bg-[#0055ff]/10 border border-[#0055ff]/30 rounded-2xl flex items-center justify-center text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-500">
                  <Mail size={32} />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black uppercase mb-2 tracking-wider">
                    Email Support
                  </h3>
                  <a
                    href="mailto:contact@bassonwheels.com"
                    className="text-[#00f0ff] text-lg font-bold hover:text-white transition-all block mt-1"
                  >
                    contact@bassonwheels.com
                  </a>
                </div>
              </div>

              {/* Card 4: Hours */}
              <div className="group flex gap-6">
                <div className="w-16 h-16 shrink-0 bg-[#0055ff]/10 border border-[#0055ff]/30 rounded-2xl flex items-center justify-center text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-500">
                  <Clock size={32} />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black uppercase mb-2 tracking-wider">
                    Showroom Timing
                  </h3>
                  <p className="text-gray-400">
                    Monday - Saturday: 09:30 AM - 08:30 PM
                  </p>
                  <p className="text-[#00f0ff] font-black mt-1 uppercase text-xs">
                    Sunday: 10:00 AM - 05:00 PM
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
