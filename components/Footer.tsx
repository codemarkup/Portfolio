'use client'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e1e] px-8 md:px-20 py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-[#444] tracking-widest uppercase">
          © 2026 Saad Mehmood
        </span>
        <span className="font-mono text-xs text-[#222] tracking-widest">
          Built with Next.js + Framer Motion
        </span>
        <a href="#hero" className="font-mono text-xs text-[#444] hover:text-[#c8f55a] transition-colors tracking-widest">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
