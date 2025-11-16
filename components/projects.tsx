'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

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

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="projects" className="py-24 px-6 bg-muted/30" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          className="space-y-4 text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Projetos em destaque</h2>
          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Alguns dos projetos que tive o prazer de trabalhar
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: 60, x: index % 2 === 0 ? -30 : 30 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
            >
              <Link href={project.link} className="group block h-full">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="overflow-hidden border-border hover:border-accent transition-all duration-300 h-full">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full"
                      >
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </motion.div>
                      <motion.div 
                        className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-300"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      />
                      <motion.div 
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <ExternalLink className="w-5 h-5 text-accent" />
                      </motion.div>
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
