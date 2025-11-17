'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface Frame {
  id: number
  video: string
  defaultPos: { x: number; y: number; w: number; h: number }
  mediaSize: number
  isHovered: boolean
}

interface DynamicFrameLayoutProps {
  frames: Frame[]
  className?: string
  hoverSize?: number
  gapSize?: number
}

export function DynamicFrameLayout({
  frames: initialFrames,
  className = '',
  hoverSize = 6,
  gapSize = 4,
}: DynamicFrameLayoutProps) {
  const [frames, setFrames] = useState(initialFrames)

  const handleMouseEnter = (id: number) => {
    setFrames((prev) =>
      prev.map((frame) =>
        frame.id === id ? { ...frame, isHovered: true } : frame
      )
    )
  }

  const handleMouseLeave = (id: number) => {
    setFrames((prev) =>
      prev.map((frame) =>
        frame.id === id ? { ...frame, isHovered: false } : frame
      )
    )
  }

  return (
    <div className={`grid grid-cols-12 gap-${gapSize} p-${gapSize} ${className}`}>
      {frames.map((frame) => (
        <motion.div
          key={frame.id}
          className="relative overflow-hidden rounded-lg bg-zinc-800"
          style={{
            gridColumn: `span ${frame.isHovered ? hoverSize : frame.defaultPos.w}`,
            gridRow: `span ${frame.isHovered ? hoverSize : frame.defaultPos.h}`,
          }}
          initial={{ scale: 1 }}
          animate={{ scale: frame.isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
          onMouseEnter={() => handleMouseEnter(frame.id)}
          onMouseLeave={() => handleMouseLeave(frame.id)}
        >
          <video
            src={frame.video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </motion.div>
      ))}
    </div>
  )
}
