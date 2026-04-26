'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const socials = [
  { label: 'GitHub', handle: '@codemarkup', href: 'https://github.com/codemarkup' },
  { label: 'LinkedIn', handle: 'Saad Mehmood', href: 'https://linkedin.com' },
  { label: 'Email', handle: 'saadmehmood7741@gmail.com', href: 'mailto:saadmehmood7741@gmail.com' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" ref={ref} className="py-32 px-8 md:px-20 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-[#c8f55a] text-xs tracking-widest">05</span>
          <div className="w-16 h-px bg-[#c8f55a]" />
          <span className="font-mono text-[#444] text-xs tracking-widest uppercase">Contact</span>
        </motion.div>

        {/* Big heading */}
        <motion.div
          initial={{ opacity: 0, y: 80, filter: 'blur(10px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h2 className="font-display font-black text-[clamp(40px,12vw,120px)] leading-[1] md:leading-[0.88] tracking-tight break-words">
            <span className="text-[#e8e3db] block">Let's</span>
            <br />
            <span className="text-[#1e1e1e] [-webkit-text-stroke:1px_#333] hover:[-webkit-text-stroke-color:#c8f55a] transition-all duration-500 cursor-default">
              connect
            </span>
            <span className="text-[#c8f55a]">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* Left - CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-body text-[#555] text-lg leading-relaxed mb-10 max-w-md">
              I'm always open to discussing new opportunities, collaboration on projects, or just having a conversation about tech and ideas.
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:saadmehmood7741@gmail.com"
              className="inline-flex items-center gap-4 font-mono text-sm px-10 py-5 bg-[#c8f55a] text-[#080808] font-medium hover:bg-[#e8e3db] transition-colors duration-300 tracking-wide group"
            >
              Send Message
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </motion.a>
          </motion.div>

          {/* Right - Socials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-px"
          >
            {socials.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                whileHover={{ x: -8, scale: 1.02 }}
                className="flex items-center justify-between p-6 border border-[#1e1e1e] hover:border-[#c8f55a]/40 hover:bg-[#0d0d0d] transition-all duration-300 group"
              >
                <div>
                  <p className="font-mono text-[10px] text-[#444] tracking-widest uppercase mb-1">{social.label}</p>
                  <p className="font-body text-[#888] group-hover:text-[#e8e3db] transition-colors">{social.handle}</p>
                </div>
                <span className="text-[#333] group-hover:text-[#c8f55a] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">↗</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
