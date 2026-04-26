'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const education = [
  {
    year: '2024 — Present',
    title: 'Bachelor of Science in Computer Science',
    place: 'Lahore Garrison University',
    detail: 'Currently in 4th Semester. Core coursework includes Data Structures, Algorithms, Object-Oriented Programming, and Web Development.',
  },
  {
    year: '2022 — 2024',
    title: 'Higher Secondary Education (ICS)',
    place: 'College / High School',
    detail: 'Completed intermediate education with a primary focus on Mathematics, Physics, and Computer Science.',
  },
]

const experience = [
  {
    year: '2023 — Present',
    title: 'Independent Full-Stack & Web3 Developer',
    place: 'Freelance / Self-Directed',
    detail: 'Architecting and deploying diverse applications including e-commerce platforms (Premier Time Pieces), utility tools (Instasnap Pro), and blogging engines (DailyInstruct).',
  },
  {
    year: '2024 — Present',
    title: 'Algorithmic Trading & Blockchain Solutions',
    place: 'Personal Initiatives',
    detail: 'Engineered an automated Gold (XAU) trading bot in Python. Built advanced crypto analytics platforms, including a live Whale Detector and a comprehensive Crypto Portfolio Dashboard.',
  },
]

function TimelineItem({ item, i, inView }: { item: typeof education[0], i: number, inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ x: 8 }}
      className="relative pl-6 pb-10 border-l border-[#1e1e1e] last:border-transparent last:pb-0 group"
    >
      {/* Dot */}
      <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full border-2 border-[#333] bg-[#080808] group-hover:border-[#c8f55a] transition-colors duration-300" />

      <span className="font-mono text-[10px] text-[#444] tracking-widest uppercase block mb-2">{item.year}</span>
      <h4 className="font-display font-bold text-lg text-[#e8e3db] mb-1 group-hover:text-white transition-colors">{item.title}</h4>
      <p className="font-mono text-xs text-[#c8f55a] mb-3">{item.place}</p>
      <p className="font-body text-[#555] text-sm leading-relaxed">{item.detail}</p>
    </motion.div>
  )
}

export default function Resume() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="resume" ref={ref} className="py-32 px-8 md:px-20 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-[#c8f55a] text-xs tracking-widest">04</span>
          <div className="w-16 h-px bg-[#c8f55a]" />
          <span className="font-mono text-[#444] text-xs tracking-widest uppercase">Resume</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-black text-[clamp(36px,5vw,64px)] leading-[0.95] tracking-tight text-[#e8e3db] mb-16"
        >
          My<br />
          <span className="text-[#333]">journey.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="font-mono text-xs text-[#444] tracking-widest uppercase mb-10 flex items-center gap-4"
            >
              <span className="text-[#c8f55a]">⬡</span> Education
            </motion.h3>
            {education.map((item, i) => (
              <TimelineItem key={i} item={item} i={i} inView={inView} />
            ))}
          </div>

          {/* Experience */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="font-mono text-xs text-[#444] tracking-widest uppercase mb-10 flex items-center gap-4"
            >
              <span className="text-[#c8f55a]">⬡</span> Experience
            </motion.h3>
            {experience.map((item, i) => (
              <TimelineItem key={i} item={item} i={i} inView={inView} />
            ))}
          </div>
        </div>

        {/* Download CV button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 pt-16 border-t border-[#1e1e1e]"
        >
          <a
            href="/Saad_Mehmood_Resume.html?print=true"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 font-mono text-sm px-8 py-4 border border-[#333] text-[#888] hover:border-[#c8f55a] hover:text-[#c8f55a] transition-all duration-300 tracking-wide group"
          >
            <span>Download CV</span>
            <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
