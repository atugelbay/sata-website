'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Portfolio from '@/components/Portfolio'
import Reviews from '@/components/Reviews'
import Contact from '@/components/Contact'
import Preloader from '@/components/Preloader'
import Footer from '@/components/Footer'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  const sections = [
    { id: 'home', title: 'Главная' },
    { id: 'about', title: 'О нас' },
    { id: 'portfolio', title: 'Кейсы' },
    { id: 'reviews', title: 'Отзывы' },
    { id: 'contact', title: 'Контакты' },
  ]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader />}
      </AnimatePresence>

      <Header 
        sections={sections.map(s => s.title)} 
        onSectionChange={(index) => scrollToSection(sections[index].id)}
      />

      <main className="scroll-smooth">
        <section id="home">
          <Hero />
        </section>
        
        <section id="about">
          <About />
        </section>
        
        <section id="portfolio">
          <Portfolio />
        </section>
        
        <section id="reviews">
          <Reviews />
        </section>
        
        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </>
  )
}
