"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { HeroHighlight } from "@/components/ui/hero-highlight"
import { Hero3DText } from "@/components/ui/hero-3d-text"
import { Hero3DScene } from "@/components/ui/hero-3d-scene"
import { Github, Linkedin, Mail, Dribbble } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function HeroSection() {
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!imageRef.current || !contentRef.current) return

    gsap.fromTo(
      imageRef.current,
      {
        scale: 0.5,
        opacity: 0,
        rotationY: -180,
      },
      {
        scale: 1,
        opacity: 1,
        rotationY: 0,
        duration: 1.5,
        ease: "back.out(1.7)",
      },
    )

    gsap.to(imageRef.current, {
      y: -50,
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top center",
        end: "bottom top",
        scrub: 1,
      },
    })
  }, [])

  return (
    <section id="home" className="relative overflow-hidden">
      <Hero3DScene />

      <HeroHighlight>
        <div className="container mx-auto px-4 sm:px-6 py-20 sm:py-32 flex flex-col items-center justify-center min-h-screen pt-20 md:pt-32 relative z-10">
          <motion.div ref={imageRef} className="mb-8 sm:mb-12 perspective-1000">
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-all duration-500 animate-pulse" />

              {/* Animated rings */}
              <div className="absolute -inset-2 border-2 border-blue-500/30 rounded-full animate-spin-slow" />
              <div className="absolute -inset-4 border-2 border-purple-500/20 rounded-full animate-spin-reverse" />

              {/* Profile image - TAMANHO AUMENTADO */}
              <div className="relative w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white/40 dark:border-white/20 shadow-2xl transform-gpu hover:scale-105 transition-transform duration-500">
                <Image
                  src="/images/6899e3b4-f44e-4189-9181-8f4e4b52db7c.jpg"
                  alt="Chelton Mahoze - UX/UI Designer"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 160px, (max-width: 768px) 224px, (max-width: 1024px) 288px, 320px"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
              >
                UX/UI Designer
              </motion.div>
            </div>
          </motion.div>

          <div ref={contentRef} className="max-w-6xl mx-auto text-center">
            <Hero3DText className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-6 bg-gradient-to-br from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-400 bg-clip-text text-transparent leading-tight">
              CHELTON MAHOZE
            </Hero3DText>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-neutral-600 dark:text-neutral-400 mb-4 font-light max-w-4xl mx-auto px-4"
            >
              Transformando ideias em{" "}
              <span className="text-blue-500 dark:text-blue-400 font-semibold">experiências digitais memoráveis</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl text-neutral-500 dark:text-neutral-500 mb-10 max-w-3xl mx-auto px-4"
            >
              Designer focado em criar interfaces que conectam pessoas e tecnologia
            </motion.p>

            {/* Social links com efeitos 3D */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.5 }}
              className="flex items-center justify-center gap-6 sm:gap-8"
            >
              {[
                { icon: Github, href: "https://github.com/chelton777", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Dribbble, href: "https://dribbble.com", label: "Dribbble" },
                { icon: Mail, href: "mailto:cheltonmahoze7@gmail.com", label: "Email" },
              ].map((social, index) => (
                <motion.div
                  key={social.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.6 + index * 0.1, duration: 0.5 }}
                >
                  <Link
                    href={social.href}
                    target={social.label !== "Email" ? "_blank" : undefined}
                    rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                    className="group relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 hover:border-blue-500/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25"
                    aria-label={social.label}
                  >
                    <social.icon className="w-6 h-6 sm:w-7 sm:h-7 text-neutral-700 dark:text-neutral-300 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </HeroHighlight>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 rounded-full border-2 border-neutral-400 dark:border-neutral-600 flex justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            className="w-1.5 h-1.5 rounded-full bg-neutral-600 dark:bg-neutral-400"
          />
        </div>
      </motion.div>
    </section>
  )
}
