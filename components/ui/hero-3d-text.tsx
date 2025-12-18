"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface Hero3DTextProps {
  children: React.ReactNode
  className?: string
}

export function Hero3DText({ children, className = "" }: Hero3DTextProps) {
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!textRef.current) return

    const chars = textRef.current.querySelectorAll(".char")

    gsap.fromTo(
      chars,
      {
        opacity: 0,
        y: 100,
        rotationX: -90,
        transformOrigin: "50% 50%",
      },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1,
        ease: "back.out(1.7)",
        stagger: 0.03,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      },
    )
  }, [])

  const splitText = (text: string) => {
    return text.split("").map((char, index) => (
      <span key={index} className="char inline-block" style={{ display: char === " " ? "inline" : "inline-block" }}>
        {char === " " ? "\u00A0" : char}
      </span>
    ))
  }

  const processChildren = (node: React.ReactNode): React.ReactNode => {
    if (typeof node === "string") {
      return splitText(node)
    }
    if (Array.isArray(node)) {
      return node.map((child, index) => <span key={index}>{processChildren(child)}</span>)
    }
    return node
  }

  return (
    <div ref={textRef} className={className}>
      {processChildren(children)}
    </div>
  )
}
