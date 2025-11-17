'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

interface Logo {
  src: string
  alt: string
}

interface LogoCloudProps {
  logos: Logo[]
}

export function LogoCloud({ logos }: LogoCloudProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div ref={ref} className="relative w-full overflow-hidden py-8">
      <div className="flex gap-12 animate-marquee">
        {[...logos, ...logos].map((logo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: (index % logos.length) * 0.1, duration: 0.5 }}
            className="flex-shrink-0 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
          >
            <Image
              src={logo.src || "/placeholder.svg"}
              alt={logo.alt}
              width={120}
              height={40}
              className="h-10 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
