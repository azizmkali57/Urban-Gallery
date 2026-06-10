'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BsInstagram } from 'react-icons/bs'

const feedItems = [
  { id: 1, colors: ['#1a3a6a', '#D4AC78'], label: 'Nikkah Frame' },
  { id: 2, colors: ['#3a1a2a', '#D47878'], label: 'Wedding Card' },
  { id: 3, colors: ['#1a3a2a', '#78D4a0'], label: 'Wall Art' },
  { id: 4, colors: ['#2a2a3a', '#a078D4'], label: 'Resin Clock' },
  { id: 5, colors: ['#3a2a1a', '#D4a078'], label: 'Photo Frame' },
  { id: 6, colors: ['#1a2a3a', '#78a8D4'], label: 'Custom Piece' },
]

const InstaPost = ({ colors, label, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: index * 0.07 }}
    viewport={{ once: true }}
    className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
    whileHover={{ scale: 1.03 }}
  >
    <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`ig-${label}`} cx="35%" cy="30%">
          <stop offset="0%" stopColor={colors[0]} stopOpacity="0.7" />
          <stop offset="100%" stopColor="#071C36" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#ig-${label})`} />
      <path d="M0,60 Q60,40 100,65 Q140,90 200,55" stroke="rgba(255,255,255,0.1)" strokeWidth="20" fill="none" />
      <path d="M0,130 Q70,110 120,135 Q160,155 200,120" stroke="rgba(255,255,255,0.07)" strokeWidth="25" fill="none" />
      <g transform="translate(100,95)">
        <ellipse cx="0" cy="0" rx="35" ry="28" fill="none" stroke={colors[1]} strokeWidth="1.5" opacity="0.9" />
        <path d="M-18,0 Q0,-18 18,0 Q10,12 0,10 Q-10,12 -18,0Z" fill={colors[1]} opacity="0.35" />
        <circle cx="0" cy="-33" r="3" fill={colors[1]} opacity="0.9" />
        <path d="M-25,10 Q0,20 25,10" stroke={colors[1]} strokeWidth="1.5" fill="none" opacity="0.7" />
      </g>
      <path d="M15,150 Q70,132 110,148 Q155,162 190,140" stroke={colors[1]} strokeWidth="1.5" fill="none" opacity="0.7" />
      {[25,65,120,165,40,140,80,175].map((x, i) => (
        <circle key={i} cx={x} cy={15 + (i * 23) % 170} r={0.8 + (i % 3) * 0.5} fill={colors[1]} opacity={0.4 + (i % 4) * 0.1} />
      ))}
    </svg>
    {/* Hover overlay */}
    <div className="absolute inset-0 bg-navy/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-2xl">
      <div className="text-center">
        <BsInstagram size={22} className="text-white mx-auto mb-1.5" />
        <div className="font-poppins text-white text-xs font-medium">{label}</div>
      </div>
    </div>
  </motion.div>
)

export default function InstagramFeed() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-16 md:py-24 px-5 md:px-10 lg:px-16" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <BsInstagram size={18} className="text-gold" />
            <a href="#" className="font-poppins text-gold text-sm font-medium tracking-wide hover:text-gold-light transition-colors">
              @urbangallery.official
            </a>
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl text-navy">Follow Our Journey</h2>
          <p className="font-poppins text-charcoal/50 text-sm mt-2">Where art meets memory</p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5 md:gap-3">
          {feedItems.map((item, i) => (
            <InstaPost key={item.id} colors={item.colors} label={item.label} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}