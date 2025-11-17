'use client'

import { motion } from 'framer-motion'
import { HeroHighlight, Highlight } from '@/components/ui/hero-highlight'
import { Github, Linkedin, Mail, Dribbble } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section id="home" className="relative">
      <HeroHighlight>
        <div className="container mx-auto px-4 sm:px-6 py-20 sm:py-32 flex flex-col items-center justify-center min-h-screen pt-20 md:pt-32">
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl">
                <Image
                  src="/images/design-mode/6899e3b4-f44e-4189-9181-8f4e4b52db7c.jpg"
                  alt="Chelton Mahoze"
                  width={128}
                  height={128}
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: [20, -5, 0],
            }}
            transition={{
              duration: 0.5,
              ease: [0.4, 0.0, 0.2, 1],
            }}
            className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-700 dark:text-white max-w-4xl leading-relaxed lg:leading-snug text-center mx-auto px-2"
          >
            Transformando ideias em{' '}
            <Highlight className="text-black dark:text-white">
              experiências digitais memoráveis
            </Highlight>
            . Designer UX & UI focado em criar interfaces que conectam pessoas e tecnologia.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex items-center justify-center gap-4 sm:gap-6 mt-8 sm:mt-12"
          >
            <Link
              href="https://github.com/chelton777"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-600 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all hover:scale-110 active:scale-95"
              aria-label="GitHub"
            >
              <Github size={24} className="sm:w-7 sm:h-7" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-600 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all hover:scale-110 active:scale-95"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} className="sm:w-7 sm:h-7" />
            </Link>
            <Link
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-600 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all hover:scale-110 active:scale-95"
              aria-label="Dribbble"
            >
              <Dribbble size={24} className="sm:w-7 sm:h-7" />
            </Link>
            <Link
              href="mailto:cheltonmahoze7@gmail.com"
              className="text-neutral-600 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all hover:scale-110 active:scale-95"
              aria-label="Email"
            >
              <Mail size={24} className="sm:w-7 sm:h-7" />
            </Link>
          </motion.div>
        </div>
      </HeroHighlight>
    </section>
  )
}
