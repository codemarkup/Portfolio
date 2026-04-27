'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const projects = [
  {
    number: '01',
    title: 'Automated Gold Trading Bot',
    description: 'Developed an algorithmic trading bot in Python that autonomously executes trades for Gold (XAU) based on predefined technical indicators and market analysis.',
    tags: ['Python', 'Algorithmic Trading', 'API'],
    link: '#',
    status: 'Completed',
  },
  {
    number: '02',
    title: 'Crypto Whale Detector',
    description: 'Built a specialized crypto analysis tool designed to detect and track large-volume "whale" transactions and institutional orders across blockchain networks in real-time.',
    tags: ['Blockchain', 'Web3', 'Data Analysis'],
    link: '#',
    status: 'Completed',
  },
  {
    number: '03',
    title: 'Crypto Analytics Dashboard',
    description: 'A comprehensive cryptocurrency platform featuring a personal portfolio tracker, live price feeds for major pairs, real-time news integration, and a crypto calculator.',
    tags: ['React', 'Next.js', 'Crypto APIs'],
    link: '#',
    status: 'Completed',
  },
  {
    number: '04',
    title: 'Premier Time Pieces',
    description: 'A premium full-stack e-commerce platform built for a luxury watch store, featuring secure checkout, product inventory management, and a sleek modern UI.',
    tags: ['E-commerce', 'Full-Stack', 'Stripe'],
    link: '#',
    status: 'Completed',
  },
  {
    number: '05',
    title: 'Instasnap Pro',
    description: 'A fast and reliable media utility application that allows users to seamlessly download Instagram videos and content via URL parsing.',
    tags: ['Web Utility', 'Media Processing', 'API'],
    link: '#',
    status: 'Completed',
  },
  {
    number: '06',
    title: 'DailyInstruct',
    description: 'A dynamic blogging website built to deliver daily guides, instructions, and articles with an integrated CMS for content management and SEO optimization.',
    tags: ['Blog', 'CMS', 'SEO'],
    link: 'https://dailyinstruct.com',
    status: 'Live',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" ref={ref} className="py-32 px-8 md:px-20 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-[#c8f55a] text-xs tracking-widest">03</span>
          <div className="w-16 h-px bg-[#c8f55a]" />
          <span className="font-mono text-[#444] text-xs tracking-widest uppercase">Projects</span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(36px,5vw,64px)] leading-[0.95] tracking-tight text-[#e8e3db]"
          >
            Selected<br />
            <span className="text-[#333]">work.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="font-body text-[#444] text-sm max-w-xs"
          >
            A collection of projects I've built and explored during my BSCS journey.
          </motion.p>
        </div>

        {/* Projects list */}
        <div className="space-y-px">
          {projects.map((project, i) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
              animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.01, x: 10, transition: { duration: 0.3 } }}
              className="project-card relative group border border-[#1e1e1e] p-5 md:p-8 hover:border-[#c8f55a]/30 transition-all duration-500 cursor-pointer bg-[#080808] hover:bg-[#0d0d0d]"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-10">

                {/* Number */}
                <span className="font-mono text-xs text-[#2a2a2a] group-hover:text-[#444] transition-colors shrink-0 mt-1">
                  {project.number}
                </span>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-3">
                    <h3 className="font-display font-bold text-xl md:text-2xl text-[#e8e3db] group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <span className={`font-mono text-[10px] px-3 py-1 shrink-0 tracking-widest uppercase ${
                      project.status === 'Live' ? 'bg-[#c8f55a]/10 text-[#c8f55a] border border-[#c8f55a]/30' :
                      project.status === 'In Progress' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30' :
                      'bg-[#1e1e1e] text-[#444] border border-[#2a2a2a]'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="font-body text-[#555] text-base leading-relaxed mb-5 group-hover:text-[#666] transition-colors">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="font-mono text-[10px] px-3 py-1 border border-[#1e1e1e] text-[#444] tracking-widest uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div className="shrink-0 w-10 h-10 border border-[#1e1e1e] flex items-center justify-center group-hover:border-[#c8f55a] group-hover:bg-[#c8f55a] transition-all duration-300 mt-1">
                  <span className="text-[#444] group-hover:text-[#080808] transition-colors text-sm">↗</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
