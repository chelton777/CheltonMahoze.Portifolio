'use client'

import { Palette, Users, Lightbulb, Target } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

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

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          className="space-y-4 text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Sobre mim</h2>
          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Sou designer UX & UI apaixonado por criar experiências digitais que fazem a diferença na
            vida das pessoas. Com foco em design centrado no usuário, trabalho para transformar
            ideias complexas em interfaces simples e intuitivas.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
            >
              <Card className="border-border hover:border-accent transition-colors h-full">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <motion.div 
                      className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <skill.icon className="w-6 h-6 text-accent" />
                    </motion.div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">{skill.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
