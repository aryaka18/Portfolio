'use client'

import { useState } from 'react'
import { skills } from '@/lib/data'

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'frontend': return 'border-blue-500 shadow-blue-300';
    case 'backend': return 'border-green-500 shadow-green-300';
    case 'database': return 'border-purple-500 shadow-purple-300';
    case 'tools': return 'border-orange-500 shadow-orange-300';
    default: return 'border-yellow-500 shadow-yellow-300'; 
  }
}

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const handleSkillClick = (skillName: string) => {
    setHoveredSkill(hoveredSkill === skillName ? null : skillName)
  }

  return (
    <section id="skills" className="py-12 md:py-16 lg:py-20 px-4 md:px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-8 md:mb-10 lg:mb-12">
          Skills & Technologies
        </h2>
        
        <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-5 justify-center">
          {skills.map((skill, idx) => {
            const isHovered = hoveredSkill === skill.name
            const colorClass = getCategoryColor(skill.category || '')

            return (
              <div
                key={idx}
                className="relative group"
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={() => handleSkillClick(skill.name)}
              >
                <div 
                  className={`
                    bg-white border-2 px-4 md:px-5 lg:px-6 py-3 md:py-3.5 lg:py-4 rounded-xl
                    transition-all duration-300 ease-in-out cursor-pointer
                    flex items-center gap-2 md:gap-3 min-w-[120px] md:min-w-[140px] lg:min-w-[150px]
                    ${isHovered 
                      ? `${colorClass} shadow-xl scale-[1.03] translate-y-[-2px]` 
                      : 'border-gray-200 hover:border-yellow-500'
                    }
                  `}
                >
                  <div 
                    className={`
                      transition-all duration-300 ease-in-out overflow-hidden
                      ${isHovered ? 'w-6 md:w-7 lg:w-8 opacity-100' : 'w-0 opacity-0'}
                    `}
                  >
                    <img 
                      src={skill.icon} 
                      alt={`${skill.name} icon`}
                      className="w-6 md:w-7 lg:w-8 h-6 md:h-7 lg:h-8 object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                      }}
                    />
                  </div>

                  {/* skill name */}
                  <span className={`text-sm md:text-base lg:text-lg font-semibold ${isHovered ? 'text-yellow-600' : 'text-gray-800'}`}>
                    {skill.name}
                  </span>
                </div>

                {/* category badge visible on hover */}
                {skill.category && isHovered && (
                  <div className={`absolute -top-2 md:-top-3 -right-2 md:-right-3 bg-yellow-500 text-gray-900 text-[10px] md:text-xs px-2 md:px-3 py-0.5 md:py-1 rounded-full shadow-md animate-fade-in font-bold`}>
                    {skill.category.charAt(0).toUpperCase() + skill.category.slice(1)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        
        {/* category legend */}
        <div className="mt-8 md:mt-10 lg:mt-12 flex flex-wrap gap-4 md:gap-5 lg:gap-6 justify-center text-xs md:text-sm font-medium text-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-blue-500 shadow-md"></div>
            <span>Frontend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-green-500 shadow-md"></div>
            <span>Backend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-purple-500 shadow-md"></div>
            <span>Database</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-orange-500 shadow-md"></div>
            <span>Tools</span>
          </div>
        </div>

      </div>
    </section>
  )
}