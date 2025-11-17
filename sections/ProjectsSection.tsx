'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DynamicFrameLayout } from '@/components/ui/dynamic-frame-layout'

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

const demoFrames = [
  {
    id: 1,
    video: 'https://static.cdn-luma.com/files/981e483f71aa764b/Company%20Thing%20Exported.mp4',
    defaultPos: { x: 0, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 2,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/WebGL%20Exported%20(1).mp4',
    defaultPos: { x: 4, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 3,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Jitter%20Exported%20Poster.mp4',
    defaultPos: { x: 8, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 4,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Exported%20Web%20Video.mp4',
    defaultPos: { x: 0, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 5,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Logo%20Exported.mp4',
    defaultPos: { x: 4, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 6,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Animation%20Exported%20(4).mp4',
    defaultPos: { x: 8, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 7,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Illustration%20Exported%20(1).mp4',
    defaultPos: { x: 0, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 8,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Art%20Direction%20Exported.mp4',
    defaultPos: { x: 4, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 9,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Product%20Video.mp4',
    defaultPos: { x: 8, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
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
    <section id="projects" className="py-16 sm:py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 sm:mb-4">
          Projetos em Destaque
        </h2>
        <p className="text-base sm:text-lg text-center text-muted-foreground max-w-2xl mx-auto px-2">
          Explore meu portfólio de trabalhos recentes
        </p>
      </div>
      
      <div className="min-h-[60vh] sm:min-h-[80vh] md:min-h-screen bg-background px-2 sm:px-4">
        <DynamicFrameLayout 
          frames={demoFrames} 
          className="w-full h-full" 
          hoverSize={5}
          gapSize={3}
        />
      </div>
    </section>
  )
}
