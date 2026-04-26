'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skills = {
  Languages: ['Python', 'JavaScript', 'TypeScript', 'C++', 'HTML', 'CSS', 'SQL'],
  Frameworks: ['Next.js', 'React', 'Node.js', 'Tailwind CSS', 'Express'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Vercel', 'Linux'],
  'AI Tools': ['ChatGPT', 'Claude AI', 'Canva AI', 'Gamma', 'Copilot'],
}

const marqueeItems = ['Next.js', 'React', 'Python', 'TypeScript', 'Tailwind', 'GitHub', 'Claude AI', 'Figma', 'Node.js', 'CSS', 'HTML', 'SQL', 'Linux', 'Vercel']

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" ref={ref} className="py-32 border-t border-[#1e1e1e] overflow-hidden">

      {/* Marquee strip */}
      <div className="mb-24 border-y border-[#1e1e1e] py-4 overflow-hidden bg-[#0d0d0d]">
        <div className="marquee-inner">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="font-mono text-xs text-[#333] tracking-widest uppercase mx-8 flex items-center gap-8">
              {item} <span className="text-[#c8f55a]">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="px-8 md:px-20 max-w-6xl mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-[#c8f55a] text-xs tracking-widest">02</span>
          <div className="w-16 h-px bg-[#c8f55a]" />
          <span className="font-mono text-[#444] text-xs tracking-widest uppercase">Skills</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-black text-[clamp(36px,5vw,64px)] leading-[0.95] tracking-tight text-[#e8e3db] mb-16"
        >
          What I<br />
          <span className="text-[#333]">work with.</span>
        </motion.h2>

        <div className="space-y-10">
          {Object.entries(skills).map(([category, items], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: ci * 0.1 }}
              className="flex flex-col md:flex-row md:items-start gap-6"
            >
              <div className="md:w-40 shrink-0">
                <span className="font-mono text-xs text-[#444] tracking-widest uppercase">{category}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: ci * 0.1 + si * 0.04 }}
                    className="font-mono text-xs px-4 py-2 border border-[#1e1e1e] text-[#666] hover:border-[#c8f55a] hover:text-[#c8f55a] transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
