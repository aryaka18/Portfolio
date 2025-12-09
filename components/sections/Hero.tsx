import { personalInfo } from '@/lib/data'

export default function Hero() {
  return (
    <section className="pt-20 sm:pt-24 md:pt-28 lg:pt-32 pb-12 sm:pb-16 md:pb-20 lg:pb-24 px-4 sm:px-6 bg-gray-50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="absolute top-[-20%] right-[-15%] w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[450px] md:h-[450px] lg:w-[600px] lg:h-[600px] bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-16 items-center">
          {/* left side text */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="text-base sm:text-lg md:text-xl text-gray-700 font-semibold mb-2">Hi! I'm {personalInfo.name}</p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-semibold text-gray-900 mb-3 sm:mb-4 md:mb-6 leading-tight tracking-tighter">
              Full Stack Developer & <span className="text-yellow-600">Creative Problem Solver</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-5 sm:mb-6 md:mb-8 lg:mb-10 leading-relaxed max-w-lg mx-auto md:mx-0">
              Building elegant solutions to complex problems, specialized in modern web technologies and creating seamless user experiences.
            </p>
            <div className="flex gap-3 sm:gap-4 justify-center md:justify-start">
              <a 
                href="#contact" 
                className="bg-yellow-500 text-gray-900 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full font-semibold shadow-lg shadow-yellow-500/50 hover:bg-yellow-600 transition transform hover:scale-105 text-xs sm:text-sm md:text-base"
              >
                Hire Me now
              </a>
            </div>
          </div>

          {/* right side image */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end relative">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96">
              <img
                src="/projects/profpict.jpg"
                alt="Profile"
                className="w-full h-full object-cover rounded-full shadow-2xl transition-all duration-500 hover:rotate-2"
              />
              {/* frame */}
              <div className="absolute top-[-8px] left-[-8px] sm:top-[-10px] sm:left-[-10px] w-full h-full border-3 sm:border-4 md:border-6 lg:border-8 border-yellow-500 rounded-[50%_70%_50%_40%/50%_40%_60%_50%] -z-10 transition-all duration-500 group-hover:scale-105"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}