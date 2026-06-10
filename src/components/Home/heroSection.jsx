'use client'

import { motion } from 'framer-motion'
import {
  ArrowRight,
  Diamond,
  Settings2,
  Heart,
  Globe,
} from 'lucide-react'

// Put your generated image in /public/images/background.png
const heroBg = '/images/background.png'

const features = [
  { icon: Diamond, label: 'Premium Quality' },
  { icon: Settings2, label: 'Fully Customisable' },
  { icon: Heart, label: 'Made with Love' },
  { icon: Globe, label: 'Worldwide Delivery' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundImage: `url(/background.png)`,
        backgroundSize: 'cover',
        backgroundPosition: '70% center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay */}
      <div className="absolute " />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 lg:px-16 pt-28 md:pt-32 lg:pt-36 pb-16 min-h-screen flex items-center">
        <div className="max-w-2xl">

          {/* Label */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-4 uppercase tracking-[5px] text-[#B88A56] text-sm font-bold"
          >
            Crafted With Love,
          </motion.div>

          {/* Title */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-playfair text-5xl md:text-6xl lg:text-7xl text-[#0B1E38] leading-[1.05] mb-1"
          >
            Made to last
          </motion.h1>

          <motion.h1
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-playfair italic text-5xl md:text-6xl lg:text-7xl text-[#B88A56] leading-[1.1] mb-5"
          >
            forever.
          </motion.h1>

          {/* Ornament */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex items-center gap-3 mb-7"
          >
            <div className="h-px w-10 bg-[#B88A56]/40" />
            <span className="text-[#B88A56] text-sm">♡</span>
            <div className="h-px w-10 bg-[#B88A56]/40" />
          </motion.div>

          {/* Description */}
          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-[#1f2937] text-base md:text-lg leading-relaxed mb-10 max-w-xl"
          >
            Personalised resin art for life's most precious moments.
            Each piece handcrafted to carry your story forever.
          </motion.p>

          {/* Features */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-10"
          >
            {features.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-md border border-[#B88A56]/20 flex items-center justify-center">
                  <Icon
                    size={18}
                    className="text-[#B88A56]"
                  />
                </div>

                <span className="text-[11px] md:text-xs text-[#0B1E38]/80 font-medium leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Buttons */}
          <motion.div
            custom={6}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#071C36] text-white font-medium hover:scale-105 transition-all duration-300"
            >
              Explore Collections
              <ArrowRight size={16} />
            </a>

            <a
              href="#customisation"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-[#B88A56] text-[#B88A56] bg-white/60 backdrop-blur-sm font-medium hover:bg-white transition-all duration-300"
            >
              Custom Order
            </a>
          </motion.div>
        </div>
      </div>

      {/* Mobile CTA */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="fixed bottom-0 left-0 right-0 z-30 md:hidden px-4 pb-5 pt-3 bg-gradient-to-t from-white via-white/95 to-transparent"
      >
        <a
          href="https://wa.me/923001234567"
          className="w-full flex items-center justify-center gap-2 rounded-full bg-[#B88A56] text-white px-6 py-4 font-medium"
        >
          Start Your Custom Piece
        </a>
      </motion.div>
    </section>
  )
}