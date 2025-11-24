'use client'

import { motion } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import { projectsAPI } from '@/lib/api'

interface Project {
  id: number
  title: string
  description: string
  image_url: string
  project_url: string
  tags: string
}

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      const response = await projectsAPI.getAll(true)
      setProjects(response.data || [])
    } catch (error) {
      console.error('Failed to load projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-gradient-to-b from-p2 to-p1 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full"
      >
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">Проекты и концепты</h2>
            <p className="text-lg text-muted max-w-2xl">
              Пара живых прототипов и шаблонов под ниши — чтобы вы видели, что получите.
            </p>
          </div>
          
          {/* Scroll Buttons */}
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 bg-p2 border border-gray-800 rounded-lg flex items-center justify-center hover:border-brand transition-colors"
              aria-label="Scroll left"
            >
              <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 bg-p2 border border-gray-800 rounded-lg flex items-center justify-center hover:border-brand transition-colors"
              aria-label="Scroll right"
            >
              <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-muted">Загрузка проектов...</div>
          </div>
        ) : projects.length > 0 ? (
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto overflow-y-hidden pb-6 scrollbar-hide snap-x snap-mandatory"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex-shrink-0 w-[340px] md:w-[380px] snap-start"
              >
                <div className="h-full bg-p2 rounded-2xl overflow-hidden border border-gray-800 hover:border-brand/50 transition-all group">
                  {project.image_url && (
                    <div className="aspect-video bg-gray-900 overflow-hidden">
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 line-clamp-1">{project.title}</h3>
                    <p className="text-muted text-sm mb-4 line-clamp-2">{project.description}</p>
                    {project.tags && (
                      <div className="flex gap-2 flex-wrap mb-4">
                        {project.tags.split(',').slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 text-xs bg-brand/10 text-brand rounded"
                          >
                            {tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                    {project.project_url && (
                      <a
                        href={project.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-brand hover:text-brand2 transition-colors text-sm font-semibold"
                      >
                        Смотреть
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Empty space at the end for better scrolling */}
            <div className="flex-shrink-0 w-8" />
          </div>
        ) : (
          <div className="border border-dashed border-gray-800 rounded-xl h-64 flex items-center justify-center">
            <p className="text-muted">Проекты скоро появятся</p>
          </div>
        )}

        {/* Scroll Hint for Mobile */}
        <div className="md:hidden text-center mt-4 text-sm text-muted flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Свайпните для просмотра
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
