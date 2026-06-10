'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { BsChevronLeft, BsChevronRight, BsStar } from 'react-icons/bs'

const testimonials = [
  {
    name: 'Ayesha Rahman',
    location: 'Dubai, UAE',
    rating: 5,
    text: "I ordered a Nikkah frame as a gift for my sister and it was absolutely stunning. The gold detailing was exquisite and it arrived perfectly packaged. It's now the centrepiece of her living room.",
    piece: 'Nikkah Frame',
    initial: 'A',
  },
  {
    name: 'Fatima Al-Zahra',
    location: 'London, UK',
    rating: 5,
    text: 'Urban Gallery created a custom Islamic calligraphy wall piece for us. The attention to detail is remarkable. Every guest who visits asks where we got it. Worth every penny — truly luxury artistry.',
    piece: 'Wall Art',
    initial: 'F',
  },
  {
    name: 'Mariam Hassan',
    location: 'Karachi, PK',
    rating: 5,
    text: 'The personalised photo frame with our anniversary date and names turned out beyond expectations. The resin is crystal clear and the gold leaf accents look absolutely premium.',
    piece: 'Photo Frame',
    initial: 'M',
  },
  {
    name: 'Sara Khan',
    location: 'Toronto, CA',
    rating: 5,
    text: 'Ordered bulk wedding favours — 50 personalised pieces — and every single one was perfect. The team communicated throughout and delivered on time. Will definitely order again.',
    piece: 'Bulk Order',
    initial: 'S',
  },
  {
    name: 'Zainab Malik',
    location: 'Riyadh, SA',
    rating: 5,
    text: 'The resin clock I ordered is a masterpiece. The deep navy and gold combination matches my interior perfectly. It keeps excellent time and looks like a piece of museum art.',
    piece: 'Resin Clock',
    initial: 'Z',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(i => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(i => (i + 1) % testimonials.length)

  const visibleCount = typeof window !== 'undefined' && window.innerWidth >= 1024 ? 3 : typeof window !== 'undefined' && window.innerWidth >= 640 ? 2 : 1

  return (
    <section className="py-20 md:py-28 bg-cream-dark relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="section-label mb-3"
            >
              Client Stories
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="section-title"
            >
              What Our Clients Say
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="flex gap-3"
          >
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300"
            >
              <BsChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-navy flex items-center justify-center text-gold hover:bg-navy-light transition-all duration-300"
            >
              <BsChevronRight size={18} />
            </button>
          </motion.div>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map(offset => {
            const index = (current + offset) % testimonials.length
            const t = testimonials[index]
            return (
              <motion.div
                key={`${current}-${offset}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: offset * 0.1 }}
                className={`card-luxury p-7 ${offset === 2 ? 'hidden lg:block' : offset === 1 ? 'hidden md:block' : ''}`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <BsStar key={i} size={14} className="text-gold fill-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-poppins text-charcoal/70 text-sm leading-relaxed mb-6 relative">
                  <span className="absolute -top-2 -left-1 text-5xl text-gold/15 font-playfair leading-none">"</span>
                  {t.text}
                </p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-5" />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-gold/40 flex items-center justify-center flex-shrink-0">
                    <span className="font-playfair text-gold font-bold">{t.initial}</span>
                  </div>
                  <div>
                    <div className="font-poppins text-navy font-semibold text-sm">{t.name}</div>
                    <div className="font-poppins text-charcoal/40 text-[11px]">{t.location}</div>
                  </div>
                  <div className="ml-auto">
                    <div className="font-poppins text-[10px] text-gold/80 bg-gold/10 border border-gold/20 rounded-full px-3 py-1">{t.piece}</div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-gold/25'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}