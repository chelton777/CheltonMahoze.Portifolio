'use client'

import { useEffect, useRef } from 'react'
import { Badge } from '@/components/ui/badge'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skillCategories = [
  {
    title: 'Design Tools',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'After Effects'],
  },
  {
    title: 'Prototyping',
    skills: ['Figma', 'Framer', 'ProtoPie', 'Principle', 'InVision'],
  },
  {
    title: 'Development',
    skills: ['HTML/CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Next.js'],
  },
  {
    title: 'Methodology',
    skills: ['Design Thinking', 'User Research', 'Wireframing', 'User Testing', 'Agile', 'Design Systems'],
  },
]

/**
 * Skills Section - Technical and design skills showcase
 * Features: Stagger reveal with wave animation effect
 */
export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const categoriesRef = useRef<HTMLDivElement>(null)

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

      // Categories stagger animation
      gsap.fromTo(
        categoriesRef.current?.children || [],
        { opacity: 0, x: -80 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: categoriesRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-32 px-6 bg-card/50">
      <div className="container mx-auto max-w-6xl">
        <h2 ref={titleRef} className="text-5xl md:text-6xl font-bold text-center mb-20">
          Habilidades & Ferramentas
        </h2>

        <div ref={categoriesRef} className="space-y-12">
          {skillCategories.map((category, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-2xl font-semibold text-accent">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="text-base px-4 py-2 hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
