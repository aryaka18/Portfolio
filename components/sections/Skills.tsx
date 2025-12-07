'use client'

import { useState } from 'react'
import { skills } from '@/lib/data'

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section id="skills" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Skills & Technologies
        </h2>
        <div className="flex flex-wrap gap-4">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="relative group"
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div 
                className={`
                  bg-white border border-gray-200 px-6 py-4 rounded-lg
                  transition-all duration-300 ease-in-out cursor-pointer
                  flex items-center gap-3 min-w-[140px]
                  ${hoveredSkill === skill.name 
                    ? 'border-gray-900 shadow-lg scale-105 -translate-y-1' 
                    : 'hover:border-gray-400'
                  }
                `}
              >
                {/* Icon - appears on hover */}
                <div 
                  className={`
                    transition-all duration-300 ease-in-out overflow-hidden
                    ${hoveredSkill === skill.name ? 'w-7 opacity-100' : 'w-0 opacity-0'}
                  `}
                >
                  <img 
                    src={skill.icon} 
                    alt={`${skill.name} icon`}
                    className="w-7 h-7 object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                </div>

                {/* Skill Name */}
                <span className="text-base font-medium text-gray-800">
                  {skill.name}
                </span>
              </div>

              {/* Category Badge - appears on hover */}
              {skill.category && hoveredSkill === skill.name && (
                <div className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs px-2 py-1 rounded-full animate-fade-in">
                  {skill.category}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Optional: Category Legend */}
        <div className="mt-12 flex flex-wrap gap-4 justify-center text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Frontend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Backend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span>Database</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span>Tools</span>
          </div>
        </div>
      </div>
    </section>
  )
}