'use client'
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [isHovered, setIsHovered] = useState(false)
  
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  const fastSpringConfig = { damping: 40, stiffness: 800, mass: 0.1 }
  const cursorXSpringFast = useSpring(cursorX, fastSpringConfig)
  const cursorYSpringFast = useSpring(cursorY, fastSpringConfig)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }
    
    window.addEventListener('mousemove', moveCursor)
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-hover]')) {
        setIsHovered(true)
      } else {
        setIsHovered(false)
      }
    }
    
    window.addEventListener('mouseover', handleMouseOver)
    
    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [cursorX, cursorY])

  return (
    <>
      <motion.div
        className="hidden lg:block fixed top-0 left-0 w-3 h-3 bg-[#c8f55a] rounded-full pointer-events-none z-[9999]"
        style={{
          x: cursorXSpringFast,
          y: cursorYSpringFast,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0 : 1,
          opacity: isHovered ? 0 : 1,
        }}
      />
      <motion.div
        className="hidden lg:block fixed top-0 left-0 w-10 h-10 border border-[#c8f55a] rounded-full pointer-events-none z-[9998]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 1.8 : 1,
          backgroundColor: isHovered ? 'rgba(200, 245, 90, 0.1)' : 'transparent',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
    </>
  )
}
