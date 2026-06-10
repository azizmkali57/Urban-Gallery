// 'use client'

// import { useRef } from 'react'
// import { motion, useInView, useScroll, useTransform } from 'framer-motion'
// import { BsArrowRight } from 'react-icons/bs'

// export default function FeaturedBanner() {
//   const ref = useRef(null)
//   const inView = useInView(ref, { once: true, margin: '-100px' })
//   const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
//   const y = useTransform(scrollYProgress, [0, 1], [-30, 30])

//   return (
//     <section ref={ref} className="py-12 md:py-20 px-5 md:px-10 lg:px-16 max-w-7xl mx-auto">
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//         className="relative rounded-4xl overflow-hidden"
//         style={{ minHeight: '420px' }}
//       >
//         {/* Navy background */}
//         <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-[#0a1f3a]" />

//         {/* Animated gold blobs */}
//         <motion.div
//           style={{ y }}
//           className="absolute top-0 right-0 w-[50%] h-full opacity-20 pointer-events-none"
//         >
//           <div className="w-full h-full" style={{
//             background: 'radial-gradient(ellipse at 70% 50%, #D4AC78 0%, transparent 70%)'
//           }} />
//         </motion.div>
//         <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

//         {/* Pattern overlay */}
//         <div className="absolute inset-0 opacity-5">
//           <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
//             <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
//               <circle cx="2" cy="2" r="1" fill="#D4AC78" />
//             </pattern>
//             <rect width="100%" height="100%" fill="url(#dots)" />
//           </svg>
//         </div>

//         {/* Content grid */}
//         <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center p-8 md:p-14 lg:p-16 min-h-[420px]">
//           {/* Left */}
//           <div>
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={inView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               className="font-poppins text-xs tracking-[0.3em] uppercase text-gold mb-4"
//             >
//               Your Vision.
//             </motion.div>
//             <motion.h2
//               initial={{ opacity: 0, x: -20 }}
//               animate={inView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.6, delay: 0.3 }}
//               className="font-playfair text-4xl md:text-5xl text-white leading-tight mb-3"
//             >
//               Our Artistry.
//             </motion.h2>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={inView ? { opacity: 1 } : {}}
//               transition={{ duration: 0.5, delay: 0.4 }}
//               className="font-poppins text-xs tracking-[0.25em] text-gold/70 uppercase mb-6"
//             >
//               100% Customisable
//             </motion.div>
//             <motion.p
//               initial={{ opacity: 0, y: 10 }}
//               animate={inView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.6, delay: 0.45 }}
//               className="font-poppins text-white/60 text-sm leading-relaxed mb-8 max-w-sm"
//             >
//               You imagine it, we create it. Every brushstroke, every swirl of resin, every golden detail — made to hold your most precious memories forever.
//             </motion.p>
//             <motion.a
//               href="#customisation"
//               initial={{ opacity: 0, y: 10 }}
//               animate={inView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.5, delay: 0.55 }}
//               className="inline-flex items-center gap-2 bg-gold text-white font-poppins text-sm font-medium px-7 py-3.5 rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-gold group"
//             >
//               Start Your Piece
//               <BsArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
//             </motion.a>
//           </div>

//           {/* Right — Process steps */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.7, delay: 0.3 }}
//             className="grid grid-cols-2 gap-4"
//           >
//             {[
//               { num: '01', label: 'Choose Design', desc: 'Select your favourite style', icon: '🎨' },
//               { num: '02', label: 'Select Size', desc: 'Pick the perfect size for your space', icon: '📐' },
//               { num: '03', label: 'Add Personalisation', desc: 'Names, dates or special notes', icon: '✏️' },
//               { num: '04', label: 'We Craft with Love', desc: 'Handmade just for you', icon: '💝' },
//             ].map((step, i) => (
//               <motion.div
//                 key={step.num}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={inView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
//                 className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-colors duration-300"
//               >
//                 <div className="text-xl mb-2">{step.icon}</div>
//                 <div className="font-poppins text-[10px] text-gold/70 mb-1">{step.num}</div>
//                 <div className="font-poppins text-white font-medium text-sm mb-1">{step.label}</div>
//                 <div className="font-poppins text-white/40 text-[11px] leading-relaxed">{step.desc}</div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* Bottom resin drip art */}
//         <div className="absolute bottom-0 right-8 opacity-30 pointer-events-none hidden md:block">
//           <svg width="120" height="100" viewBox="0 0 120 100" fill="none">
//             <path d="M60 0 Q65 30 70 50 Q75 70 60 90 Q45 70 50 50 Q55 30 60 0Z" fill="url(#resinGrad)" />
//             <defs>
//               <linearGradient id="resinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
//                 <stop offset="0%" stopColor="#1a4a8a" />
//                 <stop offset="100%" stopColor="#D4AC78" />
//               </linearGradient>
//             </defs>
//           </svg>
//         </div>
//       </motion.div>
//     </section>
//   )
// }