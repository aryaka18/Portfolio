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

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Recent Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => {
            const currentImg = currentImageIndex[idx] || 0
            const isHovered = hoveredIndex === idx

            return (
              <div 
                key={idx} 
                className={`
                  border border-gray-200 rounded-lg overflow-hidden
                  transition-all duration-300 ease-in-out
                  ${isHovered ? 'scale-105 shadow-2xl z-10' : 'scale-100 shadow-sm'}
                  hover:border-gray-900 group cursor-pointer
                `}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Image Carousel */}
                <div className="relative w-full h-53 bg-gray-100 overflow-hidden">
                  <div 
                    className="flex transition-transform duration-300 ease-in-out h-full"
                    style={{ transform: `translateX(-${currentImg * 100}%)` }}
                  >
                    {project.images.map((image, imgIdx) => (
                      <div 
                        key={imgIdx}
                        className="min-w-full h-full flex items-center justify-center bg-linear-to-br from-gray-100 to-gray-200"
                      >
                        <img 
                          src={image} 
                          alt={`${project.title} screenshot ${imgIdx + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = 'none'
                            target.parentElement!.innerHTML = `
                              <div class="flex items-center justify-center w-full h-full">
                                <span class="text-gray-400 text-sm">Image ${imgIdx + 1}</span>
                              </div>
                            `
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Carousel Navigation */}
                  {isHovered && project.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => prevImage(idx, project.images.length, e)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 transition"
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={(e) => nextImage(idx, project.images.length, e)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 transition"
                        aria-label="Next image"
                      >
                        <ChevronRight size={20} />
                      </button>

                      {/* Image Indicators */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                        {project.images.map((_, imgIdx) => (
                          <div
                            key={imgIdx}
                            className={`w-1.5 h-1.5 rounded-full transition-all ${
                              currentImg === imgIdx ? 'bg-white w-4' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    {/* <div className="flex gap-2">
                      {project.github && (
                        <a 
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 group-hover:text-gray-900 transition"
                          aria-label="View on GitHub"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={20} />
                        </a>
                      )}
                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 group-hover:text-gray-900 transition"
                        aria-label="View project"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div> */}
                  </div>
                  
                  <h4 className='font-medium text-gray-600 mb-4'>{project.place}</h4>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="text-xs bg-gray-100 px-3 py-1 rounded-full"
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
        <p className="text-large font-medium mt-8">Full Projects on Linkedin</p>
      </div>
    </section>
  )
}