// 'use client'

// import { useRef } from 'react'
// import { motion, useInView } from 'framer-motion'

// // Gallery items with SVG art representations
// const galleryItems = [
//   { id: 1, label: 'Nikkah Frame', size: 'tall', colors: ['#1a3a6a', '#D4AC78', '#ffffff'] },
//   { id: 2, label: 'Resin Clock', size: 'square', colors: ['#2a1a5a', '#a078D4', '#D4AC78'] },
//   { id: 3, label: 'Wedding Card', size: 'wide', colors: ['#3a1a2a', '#D47878', '#D4AC78'] },
//   { id: 4, label: 'Wall Art', size: 'square', colors: ['#1a3a2a', '#78D4a0', '#D4AC78'] },
//   { id: 5, label: 'Photo Frame', size: 'tall', colors: ['#3a2a1a', '#D4a078', '#ffffff'] },
//   { id: 6, label: 'Car Frame', size: 'square', colors: ['#1a2a3a', '#78a8D4', '#D4AC78'] },
// ]

// const ResinArtSVG = ({ colors, label, size }) => (
//   <svg viewBox="0 0 300 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
//     <defs>
//       <radialGradient id={`g-${label}`} cx="40%" cy="35%">
//         <stop offset="0%" stopColor={colors[0]} stopOpacity="0.8" />
//         <stop offset="60%" stopColor={colors[0]} stopOpacity="1" />
//         <stop offset="100%" stopColor={colors[2] === '#ffffff' ? '#0a1a3a' : colors[2]} stopOpacity="0.8" />
//       </radialGradient>
//       <filter id={`glow-${label}`}>
//         <feGaussianBlur stdDeviation="2.5" result="blur" />
//         <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
//       </filter>
//     </defs>
//     <rect width="300" height="300" fill={`url(#g-${label})`} />
//     {/* Marble veins */}
//     <path d="M0,80 Q80,60 150,90 Q220,120 300,80" stroke="rgba(255,255,255,0.12)" strokeWidth="25" fill="none" />
//     <path d="M0,180 Q100,160 180,190 Q250,215 300,170" stroke="rgba(255,255,255,0.08)" strokeWidth="35" fill="none" />
//     {/* Gold accent veins */}
//     <path d="M20,220 Q100,195 180,215 Q240,230 290,200" stroke={colors[1]} strokeWidth="2.5" fill="none" filter={`url(#glow-${label})`} opacity="0.9" />
//     <path d="M10,250 Q90,230 170,248 Q240,262 295,235" stroke={colors[1]} strokeWidth="1.5" fill="none" filter={`url(#glow-${label})`} opacity="0.6" />
//     {/* Central motif */}
//     <g transform="translate(150,140)" filter={`url(#glow-${label})`}>
//       <ellipse cx="0" cy="0" rx="55" ry="40" fill="none" stroke={colors[1]} strokeWidth="2" opacity="0.8" />
//       <path d="M-30,0 Q0,-25 30,0 Q15,20 0,15 Q-15,20 -30,0Z" fill={colors[1]} opacity="0.3" />
//       <circle cx="0" cy="-50" r="5" fill={colors[1]} opacity="0.8" />
//       <path d="M-40,15 Q0,30 40,15" stroke={colors[1]} strokeWidth="2" fill="none" opacity="0.7" />
//     </g>
//     {/* Gold particles */}
//     {[30,80,120,200,250,40,170,220,70,130].map((x, i) => (
//       <circle key={i} cx={x} cy={20 + (i * 30) % 260} r={1 + (i % 3) * 0.7} fill={colors[1]} opacity={0.3 + (i % 4) * 0.15} />
//     ))}
//     {/* Label */}
//     <rect x="15" y="260" width="120" height="22" rx="11" fill="rgba(0,0,0,0.4)" />
//     <text x="75" y="275" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="9" fill={colors[1]} fontWeight="500">{label}</text>
//   </svg>
// )

// export default function Gallery() {
//   const ref = useRef(null)
//   const inView = useInView(ref, { once: true, margin: '-80px' })

//   return (
//     <section id="gallery" className="py-20 md:py-28 px-5 md:px-10 lg:px-16" ref={ref}>
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-14">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             className="section-label mb-3"
//           >
//             Our Portfolio
//           </motion.div>
//           <motion.h2
//             initial={{ opacity: 0, y: 20 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             transition={{ delay: 0.1 }}
//             className="section-title mb-4"
//           >
//             Pieces That Tell Stories
//           </motion.h2>
//           <motion.div
//             initial={{ scaleX: 0 }}
//             animate={inView ? { scaleX: 1 } : {}}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="gold-divider"
//           />
//         </div>

//         {/* Masonry-style grid */}
//         <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
//           {galleryItems.map((item, i) => (
//             <motion.div
//               key={item.id}
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={inView ? { opacity: 1, scale: 1 } : {}}
//               transition={{ duration: 0.5, delay: i * 0.08 }}
//               className={`rounded-3xl overflow-hidden cursor-pointer group ${
//                 item.size === 'tall' ? 'row-span-2' : item.size === 'wide' ? 'col-span-2 md:col-span-1' : ''
//               }`}
//               style={{ minHeight: item.size === 'tall' ? '320px' : '160px' }}
//               whileHover={{ scale: 1.02 }}
//             >
//               <div className="w-full h-full relative">
//                 <ResinArtSVG colors={item.colors} label={item.label} size={item.size} />
//                 {/* Hover overlay */}
//                 <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-3xl">
//                   <div className="text-center">
//                     <div className="font-playfair text-white text-lg font-semibold">{item.label}</div>
//                     <div className="font-poppins text-gold text-xs mt-1">View Details →</div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={inView ? { opacity: 1 } : {}}
//           transition={{ delay: 0.7 }}
//           className="text-center mt-10"
//         >
//           <a href="#" className="btn-outline inline-flex items-center gap-2">
//             View Full Gallery
//           </a>
//         </motion.div>
//       </div>
//     </section>
//   )
// }