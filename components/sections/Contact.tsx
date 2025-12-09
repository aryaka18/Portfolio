import { Mail } from 'lucide-react'
import { personalInfo } from '@/lib/data'

export default function Contact() {
  return (
    <section id="contact" className="py-12 md:py-16 lg:py-20 px-4 md:px-6 bg-yellow-50/50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
          Need Creative Design? <span className="text-yellow-600">I can Help You!</span>
        </h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 mb-6 md:mb-8 lg:mb-10 max-w-3xl mx-auto px-4">
          I'm always interested in hearing about new projects and collaboration opportunities. Let's connect and build something fun.
        </p>
        <div className="flex justify-center gap-4 md:gap-6">
          <a 
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 md:gap-3 bg-yellow-500 text-gray-900 px-5 sm:px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-base lg:text-lg shadow-xl shadow-yellow-500/50 hover:bg-yellow-600 transition transform hover:scale-105"
          >
            <Mail size={18} className="md:w-5 md:h-5 lg:w-6 lg:h-6" />
            <span className="hidden xs:inline">Email Me Today</span>
            <span className="xs:hidden">Email Me</span>
          </a>
        </div>
      </div>
    </section>
  )
}