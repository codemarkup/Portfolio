'use client'
import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const roles = ['BSCS Student', 'Frontend Developer', 'Problem Solver', 'Tech Enthusiast']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  
  const { scrollY } = useScroll()
  const yBg = useTransform(scrollY, [0, 1000], [0, 200])
  const yBadge = useTransform(scrollY, [0, 1000], [0, -100])
  const opacityOut = useTransform(scrollY, [0, 400], [1, 0])

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: NodeJS.Timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 md:px-20 pt-24 overflow-hidden">

      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#e8e3db 1px, transparent 1px), linear-gradient(90deg, #e8e3db 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Accent circle */}
      <motion.div style={{ y: yBg }} className="absolute -right-10 md:right-20 top-1/4 md:top-1/3 w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full border border-[#1e1e1e] opacity-40 pointer-events-none" />
      <motion.div style={{ y: yBg }} className="absolute right-0 md:right-32 top-1/4 md:top-1/3 mt-5 md:mt-10 w-[140px] h-[140px] md:w-[280px] md:h-[280px] rounded-full border border-[#1e1e1e] opacity-30 pointer-events-none" />

      {/* Rotating badge */}
      <motion.div
        style={{ y: yBadge }}
        className="absolute right-24 top-1/2 -translate-y-1/2 w-40 h-40 hidden lg:flex items-center justify-center pointer-events-none"
      >
        <motion.svg 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 160 160" className="w-full h-full"
        >
          <defs>
            <path id="circle" d="M 80,80 m -60,0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0" />
          </defs>
          <text fontSize="11" fill="#555" fontFamily="JetBrains Mono, monospace" letterSpacing="4">
            <textPath href="#circle" startOffset="0%">SAAD MEHMOOD • DEVELOPER • LGU •</textPath>
          </text>
        </motion.svg>
        <div className="absolute w-3 h-3 rounded-full bg-[#c8f55a]" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity: opacityOut }} className="relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-2 h-2 rounded-full bg-[#c8f55a] animate-pulse" />
          <span className="font-mono text-xs text-[#666] tracking-widest uppercase">Available for opportunities</span>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } }
          }}
          className="font-display font-black text-[clamp(32px,10vw,100px)] leading-[1.1] md:leading-[0.92] tracking-tight mb-4 flex flex-col"
        >
          <div className="overflow-hidden pb-2 md:pb-4">
            <motion.span 
              variants={{
                hidden: { y: "100%", opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="block text-[#e8e3db]"
            >
              Saad
            </motion.span>
          </div>
          <div className="overflow-hidden pb-2 md:pb-4">
            <motion.span 
              variants={{
                hidden: { y: "100%", opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="block text-[#333]"
            >
              Mehmood
            </motion.span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 h-10 flex items-center"
        >
          <span className="font-mono text-xl text-[#c8f55a] whitespace-nowrap">
            {displayed}
            <span className="typewriter-cursor text-[#c8f55a]">|</span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-body text-[#666] text-lg max-w-md leading-relaxed mb-12"
        >
          A BSCS student passionate about building clean, functional digital experiences. Currently exploring web development, AI tools, and modern tech stacks.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex items-center gap-4 flex-wrap"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="font-mono text-sm px-8 py-4 bg-[#c8f55a] text-[#080808] font-medium hover:bg-[#e8e3db] transition-colors duration-300 tracking-wide inline-block"
          >
            View Projects
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="font-mono text-sm px-8 py-4 border border-[#333] text-[#888] hover:border-[#666] hover:text-[#e8e3db] transition-all duration-300 tracking-wide inline-block"
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-8 md:left-20 flex items-center gap-4"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-16 bg-gradient-to-b from-transparent via-[#444] to-[#c8f55a]"
        />
        <span className="font-mono text-[10px] text-[#444] tracking-widest uppercase rotate-90 origin-left ml-4">Scroll</span>
      </motion.div>

      {/* Removed Roll Number */}
    </section>
  )
}
