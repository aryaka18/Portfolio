import { Mail } from 'lucide-react'
import { personalInfo } from '@/lib/data'

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Let's Work Together
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities.
        </p>
        <div className="flex justify-center gap-6">
          <a 
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            <Mail size={20} />
            Email Me
          </a>
        </div>
      </div>
    </section>
  )
}