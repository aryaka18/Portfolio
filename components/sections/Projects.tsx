'use client'

import { useState } from 'react'
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react'
import { projects } from '@/lib/data'

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({})

  const nextImage = (projectIndex: number, imagesLength: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectIndex]: ((prev[projectIndex] || 0) + 1) % imagesLength
    }))
  }

  const prevImage = (projectIndex: number, imagesLength: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectIndex]: ((prev[projectIndex] || 0) - 1 + imagesLength) % imagesLength
    }))
  }

  const handleCardClick = (idx: number) => {
    // toggle hover state on click/tap
    setHoveredIndex(hoveredIndex === idx ? null : idx)
  }

  return (
    <section id="projects" className="py-12 md:py-16 lg:py-20 px-4 md:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-8 md:mb-14">Recent Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {projects.map((project, idx) => {
            const currentImg = currentImageIndex[idx] || 0
            const isHovered = hoveredIndex === idx

            return (
              <div 
                key={idx} 
                className={`
                  bg-white border-2 border-gray-100 rounded-xl overflow-hidden
                  transition-all duration-300 ease-in-out
                  ${isHovered ? 'scale-105 shadow-2xl shadow-yellow-100 z-10 border-yellow-500' : 'scale-100 shadow-lg'}
                  group cursor-pointer
                `}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleCardClick(idx)}
              >
                {/* image carousel */}
                <div className="relative w-full h-45 bg-gray-100 overflow-hidden">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out h-full"
                    style={{ transform: `translateX(-${currentImg * 100}%)` }}
                  >
                    {project.images.map((image, imgIdx) => (
                      <div 
                        key={imgIdx}
                        className="min-w-full h-full flex items-center justify-center bg-gray-100"
                      >
                        <img 
                          src={image} 
                          alt={`${project.title} screenshot ${imgIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  {/* carousel navigation */}
                  {project.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => prevImage(idx, project.images.length, e)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-yellow-600 text-white rounded-full p-1.5 transition opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={(e) => nextImage(idx, project.images.length, e)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-yellow-600 text-white rounded-full p-1.5 transition opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                        aria-label="Next image"
                      >
                        <ChevronRight size={20} />
                      </button>

                      {/* image indicators always visible */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                        {project.images.map((_, imgIdx) => (
                          <div
                            key={imgIdx}
                            className={`w-1.5 h-1.5 rounded-full transition-all ${
                              currentImg === imgIdx ? 'bg-yellow-400 w-4' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* content */}
                <div className="p-4 md:p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900">{project.title}</h3>
                    <div className="flex gap-2 md:gap-3">
                      {project.github && project.github !== '#' && (
                        <a 
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-yellow-600 transition transform hover:scale-110"
                          aria-label="View on GitHub"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={18} className="md:w-5 md:h-5" />
                        </a>
                      )}
                      {project.link && project.link !== '#' && (
                        <a 
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-yellow-600 transition transform hover:scale-110"
                          aria-label="View project"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink size={18} className="md:w-5 md:h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <h4 className='font-medium text-yellow-600 mb-3 md:mb-4 text-xs md:text-sm'>{project.place}</h4>
                  
                  <p className="text-gray-600 mb-3 md:mb-4 leading-relaxed text-xs md:text-sm">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1.5 md:gap-2 pt-2 md:pt-3 border-t border-gray-100">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="text-[10px] md:text-xs bg-yellow-100 text-yellow-800 font-medium px-2 md:px-3 py-0.5 md:py-1 rounded-full shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-sm md:text-base lg:text-lg font-semibold text-gray-700 mt-8 md:mt-12 text-center">Full Projects available on <a href="https://www.linkedin.com/in/muhammad-aryaka-zamzami-89711921a/" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:text-yellow-700 underline">Linkedin</a></p>
      </div>
    </section>
  )
}