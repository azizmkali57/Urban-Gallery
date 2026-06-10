"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BsHeart, BsPalette, BsPencil, BsBoundingBox } from "react-icons/bs";

const steps = [
  {
    num: "01",
    title: "Choose Your Design",
    desc: "Browse our catalogue or share your vision. We offer Islamic calligraphy, abstract, floral, and custom themes.",
    emojie: BsPalette,
  },
  {
    num: "02",
    title: "Select Size & Format",
    desc: "From intimate desk pieces to grand wall art — choose the dimensions that suit your space perfectly.",
    emojie: BsBoundingBox,
  },
  {
    num: "03",
    title: "Add Your Story",
    desc: "Names, dates, photos, special phrases — we incorporate everything that makes your piece uniquely yours.",
    emojie: BsPencil,
  },
  {
    num: "04",
    title: "We Craft with Love",
    desc: "Our artisans hand-pour each layer, embedding your details into the resin and finishing with real gold accents.",
    emojie: BsHeart,
  },
];

export default function Customisation() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="customisation"
      className="py-20 md:py-28 bg-cream-dark relative overflow-hidden"
    >
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold/8 blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label mb-3"
          >
            How It Works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            The Customisation Process
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="gold-divider"
          />
        </div>

        {/* Desktop horizontal timeline */}
        <div className="hidden md:block">
          {/* Connecting line */}
          <div className="relative mb-12">
            <div className="absolute top-8 left-[12%] right-[12%] h-px bg-gradient-to-r from-gold/20 via-gold/60 to-gold/20" />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{
                duration: 1.5,
                delay: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute top-8 left-[12%] right-[12%] h-px bg-gradient-to-r from-gold/30 via-gold to-gold/30 origin-left"
            />
          </div>

          <div className="grid grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                className="flex flex-col items-center text-center"
              >
                {/* Circle */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-white shadow-luxury border-2 border-gold/20 flex items-center justify-center z-10 relative hover:border-gold hover:shadow-gold transition-all duration-300 hover:scale-110">
                    <step.emojie size={28} style={{ color: step.color }} />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gold flex items-center justify-center">
                    <span className="font-poppins text-[9px] text-white font-bold">
                      {step.num}
                    </span>
                  </div>
                </div>

                <h3 className="font-playfair text-navy text-lg font-semibold mb-2">
                  {step.title}
                </h3>
                <p className="font-poppins text-charcoal/60 text-[13px] leading-relaxed">
                  {step.desc}
                </p>

                {/* Arrow between steps */}
                {i < 3 && (
                  <div className="absolute top-8 right-0 translate-x-3 z-20 hidden xl:block">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10 L16 10 M12 6 L16 10 L12 14"
                        stroke="#B88A56"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden space-y-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="flex gap-5 relative"
            >
              {/* Left - number & line */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white shadow-luxury border border-gold/30 flex items-center justify-center flex-shrink-0 z-10">
                  <step.emojie size={22} style={{ color: step.color }} />
                </div>

                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-gradient-to-b from-gold/40 to-gold/10 my-2 min-h-[40px]" />
                )}
              </div>

              {/* Right - content */}
              <div className="pb-8 pt-1 flex-1">
                <div className="font-poppins text-[10px] text-gold font-medium mb-1">
                  {step.num}
                </div>
                <h3 className="font-playfair text-navy text-lg font-semibold mb-2">
                  {step.title}
                </h3>
                <p className="font-poppins text-charcoal/60 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center mt-14"
        >
          <a
            href="https://wa.me/923001234567"
            className="btn-primary inline-flex items-center gap-2 group"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Begin Your Custom Order
          </a>
        </motion.div>
      </div>
    </section>
  );
}
