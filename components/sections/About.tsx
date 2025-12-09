import { Zap, LayoutGrid, BarChart2 } from "lucide-react";

const services = [
  {
    name: "Full Stack Development",
    icon: Zap,
    description: "Building robust, end-to-end web applications.",
  },
  {
    name: "Creative Problem Solving",
    icon: LayoutGrid,
    description: "Translating complex challenges into intuitive UIs.",
  },
  {
    name: "Data Analysis & Viz",
    icon: BarChart2,
    description: "Turning data into actionable insights and visualizations.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-12 md:py-16 lg:py-20 px-4 md:px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-8 md:mb-10 lg:mb-12 border-b-4 border-yellow-500 pb-2 inline-block">
          My Approach
        </h2>

        <div className="grid lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="max-w-5xl bg-gray-50 p-6 md:p-12 lg:p-17 xl:p-17.5 rounded-2xl shadow-xl border-t-4 border-yellow-500">
              <p className="text-base md:text-lg lg:text-xl text-gray-800 mb-4 md:mb-6 leading-relaxed">
                I'm a passionate developer with a keen eye for design and a love
                for clean, efficient code. With{" "}
                <span className="font-bold text-yellow-600">
                  1 years of professional experience
                </span>{" "}
                in web development, I specialize in building scalable
                applications that users love.
              </p>
              <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed italic border-l-4 border-gray-300 pl-3 md:pl-4">
                When I'm not coding, you can find me diving into datasets,
                building insightful visualizations, or discussing the latest
                trends in data analysis.
              </p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-gray-900">
              What I Offer:
            </h3>
            <div className="space-y-3 md:space-y-4">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 md:gap-4 p-3 md:p-4 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-yellow-100 hover:border-yellow-500 transition transform hover:scale-105 duration-300"
                >
                  <service.icon
                    size={24}
                    className="md:w-7 md:h-7 lg:w-8 lg:h-8 text-yellow-600 mt-1 shrink-0"
                  />
                  <div>
                    <h4 className="font-semibold text-base md:text-lg text-gray-900">
                      {service.name}
                    </h4>
                    <p className="text-xs md:text-sm text-gray-600">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
