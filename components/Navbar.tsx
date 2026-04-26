'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const links = ['About', 'Skills', 'Projects', 'Resume', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 px-8 py-5 flex items-center justify-between transition-all duration-500 ${
        scrolled ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#1e1e1e]' : ''
      }`}
    >
      {/* Logo */}
      <a href="#hero" className="font-display font-bold text-lg tracking-tight text-[#e8e3db]">
        SM<span className="text-[#c8f55a]">.</span>
      </a>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setActive(link)}
            className="relative font-body text-sm text-[#888] hover:text-[#e8e3db] transition-colors duration-300 group"
          >
            {link}
            <span className={`absolute -bottom-0.5 left-0 h-px bg-[#c8f55a] transition-all duration-300 ${
              active === link ? 'w-full' : 'w-0 group-hover:w-full'
            }`} />
          </a>
        ))}
      </nav>

      {/* CTA & Mobile Toggle */}
      <div className="flex items-center gap-4">
        <a
          href="#contact"
          className="hidden md:block font-mono text-xs px-4 py-2 border border-[#c8f55a] text-[#c8f55a] hover:bg-[#c8f55a] hover:text-[#080808] transition-all duration-300 tracking-widest uppercase"
        >
          Hire Me
        </a>
        <button 
          className="md:hidden flex flex-col gap-1.5 p-2 z-50 relative"
          onClick={() => setActive(active === 'menu' ? '' : 'menu')}
        >
          <motion.div animate={active === 'menu' ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="w-6 h-px bg-[#e8e3db]" />
          <motion.div animate={active === 'menu' ? { opacity: 0 } : { opacity: 1 }} className="w-6 h-px bg-[#e8e3db]" />
          <motion.div animate={active === 'menu' ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="w-6 h-px bg-[#e8e3db]" />
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={active === 'menu' ? { height: '100vh', opacity: 1 } : { height: 0, opacity: 0 }}
        className="absolute top-0 left-0 w-full bg-[#080808]/95 backdrop-blur-xl overflow-hidden flex flex-col items-center justify-center gap-8 md:hidden"
      >
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setActive('')}
            className="font-display text-3xl font-bold text-[#e8e3db] hover:text-[#c8f55a] transition-colors"
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setActive('')}
          className="mt-4 font-mono text-sm px-8 py-4 border border-[#c8f55a] text-[#c8f55a]"
        >
          HIRE ME
        </a>
      </motion.div>
    </motion.header>
  )
}
