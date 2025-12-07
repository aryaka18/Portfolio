export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Full Stack Developer & Creative Problem Solver
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Building elegant solutions to complex problems. Specialized in modern web technologies 
            and creating seamless user experiences.
          </p>
          <div className="flex gap-4">
            <a 
              href="#contact" 
              className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Get in touch
            </a>
            <a 
              href="#projects" 
              className="border border-gray-300 px-8 py-3 rounded-lg hover:border-gray-900 transition"
            >
              View work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}