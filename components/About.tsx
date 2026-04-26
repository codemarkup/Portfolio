'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { label: 'University', value: 'Lahore Garrison University' },
  { label: 'Degree', value: 'BSCS' },
  { label: 'Semester', value: '4th' },
  { label: 'Location', value: 'Lahore, PK' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-32 px-8 md:px-20 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-[#c8f55a] text-xs tracking-widest">01</span>
          <div className="w-16 h-px bg-[#c8f55a]" />
          <span className="font-mono text-[#444] text-xs tracking-widest uppercase">About</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">

          {/* Left - Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black text-[clamp(36px,5vw,64px)] leading-[0.95] tracking-tight text-[#e8e3db] mb-8"
            >
              Curious mind,<br />
              <span className="text-[#333]">clean code.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-body text-[#666] text-lg leading-relaxed mb-6"
            >
              I'm Saad Mehmood, a BSCS student with a genuine interest in how technology shapes the world. I enjoy building things for the web and exploring how AI tools can make everyday tasks smarter.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-body text-[#555] text-lg leading-relaxed mb-10"
            >
              When I'm not studying, I'm experimenting with new frameworks, building personal projects, or figuring out how to make things look great and work even better.
            </motion.p>

            <motion.a
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              href="#contact"
              className="font-mono text-sm text-[#c8f55a] border-b border-[#c8f55a] pb-0.5 hover:pb-2 transition-all duration-300 tracking-wide"
            >
              Let's work together →
            </motion.a>
          </div>

          {/* Right - Stats */}
          <div>
            <div className="grid grid-cols-2 gap-px bg-[#1e1e1e]">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="bg-[#080808] p-8 hover:bg-[#111] transition-colors duration-300"
                >
                  <p className="font-mono text-[10px] text-[#444] tracking-widest uppercase mb-3">{stat.label}</p>
                  <p className="font-display font-bold text-xl text-[#e8e3db]">{stat.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Quote block
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-px bg-[#111] p-8 border-l-2 border-[#c8f55a]"
            >
              <p className="font-body italic text-[#555] text-base leading-relaxed">
                "Your resume is your first code — write it well."
              </p>
            </motion.div> */}
          </div>
        </div>
      </div>
    </section>
  )
}
