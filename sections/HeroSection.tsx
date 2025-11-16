'use client'

import { useEffect, useRef } from 'react'
import { Github, Linkedin, Mail, Dribbble, ArrowDown } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hero Section - Premium landing area with GSAP animations
 * Features: Stagger text reveal, parallax effects, scroll indicator
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const socialsRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial animations - Stagger reveal
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 100, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, delay: 0.3 }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          ctaRef.current?.children || [],
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 },
          '-=0.4'
        )
        .fromTo(
          socialsRef.current?.children || [],
          { opacity: 0, scale: 0, rotate: -180 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.5, stagger: 0.1 },
          '-=0.3'
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.2'
        )

      // Parallax scroll effect
      gsap.to(sectionRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Scroll indicator animation loop
      gsap.to(scrollIndicatorRef.current, {
        y: 10,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
    >
      {/* Premium gradient glow background */}
      <div className="absolute inset-0 gradient-glow" />
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="space-y-8 text-center">
          <div className="space-y-6">
            <h1
              ref={titleRef}
              className="text-6xl lg:text-9xl tracking-tight font-bold text-gradient"
            >
              Chelton Mahoze
            </h1>
            
            <p
              ref={subtitleRef}
              className="text-3xl md:text-4xl text-foreground/90 font-semibold"
            >
              Designer UX & UI
            </p>
          </div>

          <p
            ref={descRef}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Transformando ideias complexas em experiências digitais simples, elegantes e 
            centradas no usuário. Design que conecta pessoas e tecnologia.
          </p>

          <div ref={ctaRef} className="flex items-center justify-center gap-4 flex-wrap pt-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
              <Link href="#projects">Ver Projetos</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-semibold">
              <Link href="#contact">Entrar em Contato</Link>
            </Button>
          </div>

          <div ref={socialsRef} className="flex items-center justify-center gap-6 pt-8">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <Github size={28} />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={28} />
            </Link>
            <Link
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="Dribbble"
            >
              <Dribbble size={28} />
            </Link>
            <Link
              href="mailto:cheltonmahoze7@gmail.com"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail size={28} />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-sm font-medium">Scroll</span>
        <ArrowDown size={20} />
      </div>
    </section>
  )
}
