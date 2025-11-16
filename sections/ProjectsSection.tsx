'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'App de Finanças Pessoais',
    description:
      'Redesign completo de aplicativo de controle financeiro com foco em simplicidade e clareza visual',
    image: '/financial-app-interface.png',
    tags: ['UI Design', 'UX Research', 'Prototyping'],
    link: '/templates/financas',
  },
  {
    title: 'E-commerce de Moda',
    description:
      'Plataforma de compras online com experiência otimizada para conversão e navegação intuitiva',
    image: '/fashion-ecommerce-website.png',
    tags: ['Web Design', 'User Testing', 'Figma'],
    link: '/templates/ecommerce',
  },
  {
    title: 'Dashboard Analytics',
    description:
      'Interface de visualização de dados com gráficos interativos e navegação simplificada',
    image: '/analytics-dashboard.png',
    tags: ['Data Visualization', 'UI Design', 'Interaction'],
    link: '/templates/dashboard',
  },
  {
    title: 'App de Saúde e Bem-estar',
    description:
      'Aplicativo mobile para acompanhamento de exercícios e nutrição com design minimalista',
    image: '/health-wellness-app-design.jpg',
    tags: ['Mobile Design', 'UX/UI', 'Prototyping'],
    link: '/templates/saude',
  },
]

/**
 * Projects Section - Portfolio showcase with premium animations
 * Features: Parallax images, zoom-in effect, stagger reveal
 */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)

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

      // Projects stagger animation with alternating directions
      const projects = projectsRef.current?.children || []
      Array.from(projects).forEach((project, index) => {
        const xStart = index % 2 === 0 ? -100 : 100

        gsap.fromTo(
          project,
          { opacity: 0, x: xStart, y: 50 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: project,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        )

        // Parallax effect on project cards
        gsap.to(project, {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: project,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })

        // Image zoom effect on scroll
        const image = project.querySelector('.project-image')
        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.2 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: project,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1,
              },
            }
          )
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-6 text-center mb-20">
          <h2 ref={titleRef} className="text-5xl md:text-6xl font-bold">
            Projetos em Destaque
          </h2>
          <p
            ref={descRef}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Alguns dos projetos que tive o prazer de trabalhar
          </p>
        </div>

        <div ref={projectsRef} className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <Link key={index} href={project.link} className="group block">
              <Card className="overflow-hidden border-border hover:border-accent transition-all duration-500 h-full">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={project.title}
                    fill
                    className="object-cover project-image transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-300" />
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
