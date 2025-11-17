'use client'

import { useEffect, useRef } from 'react'
import { Palette, Users, Lightbulb, Target, Award, Zap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  {
    icon: Palette,
    title: 'Design de Interface',
    description: 'Criação de interfaces visuais atraentes e funcionais com foco em usabilidade e estética moderna',
  },
  {
    icon: Users,
    title: 'Experiência do Usuário',
    description: 'Pesquisa profunda e análise de usuários para criar experiências memoráveis e centradas nas pessoas',
  },
  {
    icon: Lightbulb,
    title: 'Design Thinking',
    description: 'Resolução criativa de problemas através de metodologias ágeis e pensamento inovador',
  },
  {
    icon: Target,
    title: 'Prototipagem Rápida',
    description: 'Desenvolvimento ágil de protótipos interativos e testes de usabilidade iterativos',
  },
  {
    icon: Award,
    title: 'Design System',
    description: 'Criação de sistemas de design escaláveis e componentes reutilizáveis para consistência',
  },
  {
    icon: Zap,
    title: 'Animações & Motion',
    description: 'Micro-interações e animações que trazem vida e personalidade às interfaces',
  },
]

/**
 * About Section - Professional bio with skill cards
 * Features: Fade-up animations, stagger reveal for cards, hover effects
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Description animation
      gsap.fromTo(
        descRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: descRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Cards stagger animation
      gsap.fromTo(
        cardsRef.current?.children || [],
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="space-y-4 sm:space-y-6 text-center mb-12 sm:mb-16 md:mb-20">
          <h2 ref={titleRef} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Sobre Mim
          </h2>
          <p
            ref={descRef}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2"
          >
            Sou designer UX & UI apaixonado por criar experiências digitais que fazem a diferença na
            vida das pessoas. Com foco em design centrado no usuário e atenção aos detalhes, trabalho para transformar
            ideias complexas em interfaces simples, intuitivas e visualmente impactantes.
          </p>
        </div>

        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="border-border hover:border-accent transition-all duration-300 group hover:shadow-lg hover:shadow-accent/10"
            >
              <CardContent className="pt-6 sm:pt-8 pb-5 sm:pb-6 text-center px-4">
                <div className="space-y-3 sm:space-y-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                    <skill.icon className="w-7 h-7 sm:w-8 sm:h-8 text-accent" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg sm:text-xl group-hover:text-accent transition-colors">{skill.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
