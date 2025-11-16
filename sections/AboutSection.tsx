'use client'

import { useEffect, useRef } from 'react'
import { Palette, Users, Lightbulb, Target } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  {
    icon: Palette,
    title: 'Design de Interface',
    description: 'Criação de interfaces visuais atraentes e funcionais com foco em usabilidade',
  },
  {
    icon: Users,
    title: 'Experiência do Usuário',
    description: 'Pesquisa e análise de usuários para criar experiências centradas nas pessoas',
  },
  {
    icon: Lightbulb,
    title: 'Design Thinking',
    description: 'Resolução criativa de problemas através de metodologias ágeis',
  },
  {
    icon: Target,
    title: 'Prototipagem',
    description: 'Desenvolvimento de protótipos interativos e testes de usabilidade',
  },
]

/**
 * About Section - Professional bio with skill cards
 * Features: Fade-up animations, stagger reveal for cards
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
          stagger: 0.15,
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
    <section id="about" ref={sectionRef} className="py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-6 text-center mb-20">
          <h2 ref={titleRef} className="text-5xl md:text-6xl font-bold">
            Sobre Mim
          </h2>
          <p
            ref={descRef}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Sou designer UX & UI apaixonado por criar experiências digitais que fazem a diferença na
            vida das pessoas. Com foco em design centrado no usuário, trabalho para transformar
            ideias complexas em interfaces simples e intuitivas.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="border-border hover:border-accent transition-all duration-300 group"
            >
              <CardContent className="pt-8 pb-6 text-center">
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <skill.icon className="w-8 h-8 text-accent" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-xl">{skill.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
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
