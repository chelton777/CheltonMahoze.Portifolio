'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useSpring, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/theme-toggle'

interface NavItem {
  label: string
  id: string
}

export function PremiumNavigation() {
  const [activeSection, setActiveSection] = useState('home')
  const [expanded, setExpanded] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const prevSectionRef = useRef('home')
  
  const navItems: NavItem[] = [
    { label: 'Início', id: 'home' },
    { label: 'Sobre', id: 'about' },
    { label: 'Projetos', id: 'projects' },
    { label: 'Contato', id: 'contact' },
  ]

  const pillWidth = useSpring(140, { stiffness: 220, damping: 25, mass: 1 })
  const pillShift = useSpring(0, { stiffness: 220, damping: 25, mass: 1 })

  useEffect(() => {
    if (hovering) {
      setExpanded(true)
      pillWidth.set(580)
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    } else {
      hoverTimeoutRef.current = setTimeout(() => {
        setExpanded(false)
        pillWidth.set(140)
      }, 600)
    }

    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    }
  }, [hovering, pillWidth])

  const handleMouseEnter = () => {
    setHovering(true)
  }

  const handleMouseLeave = () => {
    setHovering(false)
  }

  const handleSectionClick = (sectionId: string) => {
    setIsTransitioning(true)
    prevSectionRef.current = sectionId
    setActiveSection(sectionId)
    setHovering(false)
    setMobileMenuOpen(false)
    
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    
    setTimeout(() => {
      setIsTransitioning(false)
    }, 400)
  }

  const activeItem = navItems.find(item => item.id === activeSection)

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden md:block fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <motion.nav
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative rounded-full"
          style={{
            width: pillWidth,
            height: '56px',
            background: `
              linear-gradient(135deg, 
                #fcfcfd 0%, 
                #f8f8fa 15%, 
                #f3f4f6 30%, 
                #eeeff2 45%, 
                #e9eaed 60%, 
                #e4e5e8 75%, 
                #dee0e3 90%, 
                #e2e3e6 100%
              )
            `,
            boxShadow: expanded
              ? `
                0 2px 4px rgba(0, 0, 0, 0.08),
                0 6px 12px rgba(0, 0, 0, 0.12),
                0 12px 24px rgba(0, 0, 0, 0.14),
                0 24px 48px rgba(0, 0, 0, 0.10),
                inset 0 2px 2px rgba(255, 255, 255, 0.8),
                inset 0 -3px 8px rgba(0, 0, 0, 0.12),
                inset 3px 3px 8px rgba(0, 0, 0, 0.10),
                inset -3px 3px 8px rgba(0, 0, 0, 0.09),
                inset 0 -1px 2px rgba(0, 0, 0, 0.08)
              `
              : isTransitioning
              ? `
                0 3px 6px rgba(0, 0, 0, 0.10),
                0 8px 16px rgba(0, 0, 0, 0.08),
                0 16px 32px rgba(0, 0, 0, 0.06),
                0 1px 2px rgba(0, 0, 0, 0.10),
                inset 0 2px 1px rgba(255, 255, 255, 0.85),
                inset 0 -2px 6px rgba(0, 0, 0, 0.08),
                inset 2px 2px 8px rgba(0, 0, 0, 0.06),
                inset -2px 2px 8px rgba(0, 0, 0, 0.05),
                inset 0 0 1px rgba(0, 0, 0, 0.12),
                inset 0 0 20px rgba(255, 255, 255, 0.15)
              `
              : `
                0 3px 6px rgba(0, 0, 0, 0.12),
                0 8px 16px rgba(0, 0, 0, 0.10),
                0 16px 32px rgba(0, 0, 0, 0.08),
                0 1px 2px rgba(0, 0, 0, 0.12),
                inset 0 2px 1px rgba(255, 255, 255, 0.7),
                inset 0 -2px 6px rgba(0, 0, 0, 0.10),
                inset 2px 2px 8px rgba(0, 0, 0, 0.08),
                inset -2px 2px 8px rgba(0, 0, 0, 0.07),
                inset 0 0 1px rgba(0, 0, 0, 0.15)
              `,
            x: pillShift,
            overflow: 'hidden',
            transition: 'box-shadow 0.3s ease-out',
          }}
        >
          {/* Light effects */}
          <div 
            className="absolute inset-x-0 top-0 rounded-t-full pointer-events-none"
            style={{
              height: '2px',
              background: 'linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 5%, rgba(255, 255, 255, 1) 15%, rgba(255, 255, 255, 1) 85%, rgba(255, 255, 255, 0.95) 95%, rgba(255, 255, 255, 0) 100%)',
              filter: 'blur(0.3px)',
            }}
          />
          
          <div 
            className="absolute inset-x-0 top-0 rounded-full pointer-events-none"
            style={{
              height: '55%',
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.25) 30%, rgba(255, 255, 255, 0.10) 60%, rgba(255, 255, 255, 0) 100%)',
            }}
          />

          {/* Navigation items container */}
          <div 
            ref={containerRef}
            className="relative z-10 h-full flex items-center justify-center px-6"
            style={{
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro", Poppins, sans-serif',
            }}
          >
            {!expanded && (
              <div className="flex items-center relative">
                <AnimatePresence mode="wait">
                  {activeItem && (
                    <motion.span
                      key={activeItem.id}
                      initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                      transition={{
                        duration: 0.35,
                        ease: [0.4, 0.0, 0.2, 1]
                      }}
                      style={{
                        fontSize: '15.5px',
                        fontWeight: 680,
                        color: '#1a1a1a',
                        letterSpacing: '0.45px',
                        whiteSpace: 'nowrap',
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", Poppins, sans-serif',
                        WebkitFontSmoothing: 'antialiased',
                        MozOsxFontSmoothing: 'grayscale',
                        textShadow: `
                          0 1px 0 rgba(0, 0, 0, 0.35),
                          0 -1px 0 rgba(255, 255, 255, 0.8),
                          1px 1px 0 rgba(0, 0, 0, 0.18),
                          -1px 1px 0 rgba(0, 0, 0, 0.15)
                        `,
                      }}
                    >
                      {activeItem.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            )}

            {expanded && (
              <div className="flex items-center justify-evenly w-full">
                {navItems.map((item, index) => {
                  const isActive = item.id === activeSection
                  
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ 
                        delay: index * 0.08,
                        duration: 0.25,
                        ease: 'easeOut'
                      }}
                      onClick={() => handleSectionClick(item.id)}
                      className="relative cursor-pointer transition-all duration-200"
                      style={{
                        fontSize: isActive ? '15.5px' : '15px',
                        fontWeight: isActive ? 680 : 510,
                        color: isActive ? '#1a1a1a' : '#656565',
                        textDecoration: 'none',
                        letterSpacing: '0.45px',
                        background: 'transparent',
                        border: 'none',
                        padding: '10px 16px',
                        outline: 'none',
                        whiteSpace: 'nowrap',
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", Poppins, sans-serif',
                        WebkitFontSmoothing: 'antialiased',
                        MozOsxFontSmoothing: 'grayscale',
                        transform: isActive ? 'translateY(-1.5px)' : 'translateY(0)',
                        textShadow: isActive 
                          ? `
                            0 1px 0 rgba(0, 0, 0, 0.35),
                            0 -1px 0 rgba(255, 255, 255, 0.8),
                            1px 1px 0 rgba(0, 0, 0, 0.18),
                            -1px 1px 0 rgba(0, 0, 0, 0.15)
                          `
                          : `
                            0 1px 0 rgba(0, 0, 0, 0.22),
                            0 -1px 0 rgba(255, 255, 255, 0.65),
                            1px 1px 0 rgba(0, 0, 0, 0.12),
                            -1px 1px 0 rgba(0, 0, 0, 0.10)
                          `,
                      }}
                    >
                      {item.label}
                    </motion.button>
                  )
                })}
              </div>
            )}
          </div>
        </motion.nav>
      </div>

      <div className="md:hidden fixed top-4 left-4 right-4 z-50">
        <motion.nav
          className="relative rounded-full"
          style={{
            height: '56px',
            background: `
              linear-gradient(135deg, 
                #fcfcfd 0%, 
                #f8f8fa 15%, 
                #f3f4f6 30%, 
                #eeeff2 45%, 
                #e9eaed 60%, 
                #e4e5e8 75%, 
                #dee0e3 90%, 
                #e2e3e6 100%
              )
            `,
            boxShadow: mobileMenuOpen
              ? `
                0 2px 4px rgba(0, 0, 0, 0.08),
                0 6px 12px rgba(0, 0, 0, 0.12),
                0 12px 24px rgba(0, 0, 0, 0.14),
                inset 0 2px 2px rgba(255, 255, 255, 0.8),
                inset 0 -3px 8px rgba(0, 0, 0, 0.12),
                inset 3px 3px 8px rgba(0, 0, 0, 0.10)
              `
              : `
                0 3px 6px rgba(0, 0, 0, 0.12),
                0 8px 16px rgba(0, 0, 0, 0.10),
                0 16px 32px rgba(0, 0, 0, 0.08),
                inset 0 2px 1px rgba(255, 255, 255, 0.7),
                inset 0 -2px 6px rgba(0, 0, 0, 0.10),
                inset 2px 2px 8px rgba(0, 0, 0, 0.08)
              `,
            transition: 'box-shadow 0.3s ease-out',
          }}
        >
          {/* Light effects */}
          <div 
            className="absolute inset-x-0 top-0 rounded-t-full pointer-events-none"
            style={{
              height: '2px',
              background: 'linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 10%, rgba(255, 255, 255, 1) 20%, rgba(255, 255, 255, 1) 80%, rgba(255, 255, 255, 0.95) 90%, rgba(255, 255, 255, 0) 100%)',
              filter: 'blur(0.3px)',
            }}
          />
          
          <div 
            className="absolute inset-x-0 top-0 rounded-full pointer-events-none"
            style={{
              height: '55%',
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.25) 30%, rgba(255, 255, 255, 0.10) 60%, rgba(255, 255, 255, 0) 100%)',
            }}
          />

          <div className="relative z-10 h-full flex items-center justify-between px-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/design-mode/WALKGENISIS%20%C3%8Dcone%20do%20App.jpg"
                alt="Logo"
                className="w-9 h-9 rounded-lg"
              />
              <span 
                className="text-base font-sans font-medium"
                style={{
                  fontWeight: 680,
                  color: '#1a1a1a',
                  letterSpacing: '0.45px',
                  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
                  textShadow: `
                    0 1px 0 rgba(0, 0, 0, 0.35),
                    0 -1px 0 rgba(255, 255, 255, 0.8),
                    1px 1px 0 rgba(0, 0, 0, 0.18)
                  `,
                }}
              >
                walk
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-black/5 active:bg-black/10 transition-all"
                style={{
                  color: '#1a1a1a',
                }}
                aria-label="Toggle menu"
              >
                <motion.div
                  animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.div>
              </button>
            </div>
          </div>
        </motion.nav>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed top-[72px] left-4 right-4 z-40 rounded-2xl overflow-hidden"
            style={{
              background: `
                linear-gradient(135deg, 
                  #fcfcfd 0%, 
                  #f8f8fa 15%, 
                  #f3f4f6 30%, 
                  #eeeff2 45%, 
                  #e9eaed 60%, 
                  #e4e5e8 75%, 
                  #dee0e3 90%, 
                  #e2e3e6 100%
                )
              `,
              boxShadow: `
                0 4px 8px rgba(0, 0, 0, 0.10),
                0 8px 16px rgba(0, 0, 0, 0.12),
                0 16px 32px rgba(0, 0, 0, 0.08),
                inset 0 2px 2px rgba(255, 255, 255, 0.8),
                inset 0 -2px 6px rgba(0, 0, 0, 0.10)
              `,
            }}
          >
            {/* Light effect for menu */}
            <div 
              className="absolute inset-x-0 top-0 pointer-events-none"
              style={{
                height: '2px',
                background: 'linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 10%, rgba(255, 255, 255, 1) 20%, rgba(255, 255, 255, 1) 80%, rgba(255, 255, 255, 0.95) 90%, rgba(255, 255, 255, 0) 100%)',
              }}
            />
            
            <nav className="px-4 py-4 space-y-1">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleSectionClick(item.id)}
                  className="w-full text-left px-4 py-3 rounded-xl transition-all"
                  style={{
                    fontSize: activeSection === item.id ? '15px' : '14.5px',
                    fontWeight: activeSection === item.id ? 680 : 510,
                    color: activeSection === item.id ? '#1a1a1a' : '#656565',
                    letterSpacing: '0.4px',
                    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
                    background: activeSection === item.id 
                      ? 'linear-gradient(135deg, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.05) 100%)'
                      : 'transparent',
                    textShadow: activeSection === item.id
                      ? `
                        0 1px 0 rgba(0, 0, 0, 0.35),
                        0 -1px 0 rgba(255, 255, 255, 0.8)
                      `
                      : 'none',
                  }}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
