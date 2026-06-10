'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { BiMinus, BiPlus } from 'react-icons/bi'

const faqs = [
  {
    q: 'How long does a custom order take?',
    a: 'Most custom orders are completed and dispatched within 7–10 business days. For bulk orders (20+ pieces), please allow 14–21 days. We always confirm the timeline before beginning your order.',
  },
  {
    q: 'What information do I need to provide for a personalised piece?',
    a: 'Typically: the design style you prefer, the size, any names or dates, photos if it\'s a photo piece, and any colour preferences. Our team will guide you through a short consultation before starting.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes! We ship worldwide. Orders are carefully packaged with custom foam inserts and handled by reputable couriers. International shipping usually takes 7–14 business days depending on destination.',
  },
  {
    q: 'Can I request a completely custom design not shown in your catalogue?',
    a: 'Absolutely. Custom designs are our specialty. Share your vision, mood board, or reference images and our artisans will bring it to life — from concept to creation.',
  },
  {
    q: 'What materials do you use?',
    a: 'We use premium UV-resistant epoxy resin, real 24K gold leaf, professional pigments, and high-quality substrates including solid wood backing. All materials are food-safe and non-toxic once cured.',
  },
  {
    q: 'Do you offer bulk discounts for weddings or corporate gifts?',
    a: 'Yes. We offer tiered pricing for orders of 10+ pieces. Contact us on WhatsApp with your requirements for a custom quote tailored to your event or corporate needs.',
  },
]

const FAQItem = ({ q, a, isOpen, toggle }) => (
  <div className="border-b border-gold/15">
    <button
      onClick={toggle}
      className="w-full flex items-center justify-between gap-4 py-5 text-left group"
    >
      <span className="font-poppins text-navy font-medium text-sm md:text-base leading-relaxed group-hover:text-gold transition-colors duration-200">
        {q}
      </span>
      <span className="flex-shrink-0 w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center group-hover:bg-gold group-hover:border-gold group-hover:text-white transition-all duration-300 text-gold">
        {isOpen ? <BiMinus size={14} /> : <BiPlus size={14} />}
      </span>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="font-poppins text-charcoal/60 text-sm leading-relaxed pb-5 pr-12">
            {a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
)

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="contact" className="py-20 md:py-28 px-5 md:px-10 lg:px-16" ref={ref}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label mb-3"
          >
            Got Questions?
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="gold-divider"
          />
        </div>

        {/* FAQ list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-3xl px-6 md:px-10 py-4"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center font-poppins text-charcoal/50 text-sm mt-8"
        >
          Still have questions?{' '}
          <a href="https://wa.me/923001234567" className="text-gold hover:text-gold-light transition-colors font-medium">
            Chat with us on WhatsApp →
          </a>
        </motion.p>
      </div>
    </section>
  )
}