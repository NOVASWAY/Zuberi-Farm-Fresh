"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { Leaf, CheckCircle2, Droplets, Zap } from "lucide-react"

const supportServices = [
  {
    icon: <Droplets className="w-5 h-5" />,
    title: "Soil Analysis",
    text: "Comprehensive soil testing and recommendations.",
  },
  {
    icon: <Leaf className="w-5 h-5" />,
    title: "Crop Planning",
    text: "Strategic planning for optimal yields.",
  },
  {
    icon: <CheckCircle2 className="w-5 h-5" />,
    title: "Pest Management",
    text: "Integrated pest management solutions.",
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Irrigation Consulting",
    text: "Advanced water management and irrigation systems.",
  },
]

const techSolutions = [
  "Efficient Irrigation Systems",
  "Energy-Efficient Equipment",
  "Resource Monitoring",
  "Sustainable Energy Solutions",
  "Farm Automation",
]

export function Services() {
  const { ref, isVisible } = useScrollReveal({ triggerOnce: true, threshold: 0.1 })

  const revealClass = (delay = "") =>
    `reveal ${isVisible ? "visible" : ""} reveal-up ${delay}`.trim()

  return (
    <section id="services" className="py-16 md:py-28 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -z-10 bottom-0 left-0 w-full h-[400px] bg-gradient-to-t from-green-100/60 to-transparent dark:from-green-900/40 dark:to-transparent" />
      <div className="absolute -z-10 top-0 right-0 w-[500px] h-[500px] rounded-full bg-amber-100/30 dark:bg-amber-900/20 blur-[100px] animate-float animation-delay-[2000ms]" aria-hidden="true" />

      <div className="container px-4 md:px-6 mx-auto">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up mb-14 text-center max-w-3xl mx-auto`}>
          <span className="inline-flex items-center gap-2 rounded-full bg-green-50/80 dark:bg-green-900/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-green-700 dark:text-green-300 border border-green-100/50 dark:border-green-800/30 backdrop-blur-sm">
            <Zap className="w-3 h-3" />
            We Help You Grow
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-green-800 dark:text-white mt-4 mb-6 leading-tight">
            Our Services
          </h2>
          <p className="text-lg text-green-600 dark:text-green-400 leading-relaxed">
            Comprehensive support and technology solutions for your farming success.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Agronomic Support Card */}
          <div
            ref={ref}
            className={`glass-card hover-lift group ${revealClass("reveal-delay-1")} relative overflow-hidden`}
          >
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-emerald-500 to-green-500" />
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-800/40 flex items-center justify-center text-green-600 dark:text-green-400 shadow-lg shadow-green-500/20">
                  <Leaf className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-green-800 dark:text-white">
                  Agronomic Support
                </h3>
              </div>
              <p className="text-green-700 dark:text-green-300 mb-6 leading-relaxed text-sm">
                Our team provides comprehensive support to help you achieve optimal results in your farming endeavors.
              </p>
              <div className="space-y-3 pl-4">
                {supportServices.map((service, i) => (
                  <div
                    key={service.title}
                    className="flex items-start gap-3 group-hover:pl-2 transition-all"
                  >
                    <div className="flex-shrink-0 mt-1.5 w-2 h-2 rounded-full bg-green-500 group-hover:bg-emerald-400 transition-colors" />
                    <div>
                      <h4 className="font-medium text-green-800 dark:text-green-300 text-sm">
                        {service.title}
                      </h4>
                      <p className="text-xs text-green-600 dark:text-green-400">{service.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technology Solutions Card */}
          <div
            ref={ref}
            className={`glass-card hover-lift group ${revealClass("reveal-delay-2")} relative overflow-hidden`}
          >
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-amber-500 to-orange-500" />
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-lg shadow-amber-500/20">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-green-800 dark:text-white">
                  Technology Solutions
                </h3>
              </div>
              <p className="text-green-700 dark:text-green-300 mb-6 leading-relaxed text-sm">
                Cutting-edge agricultural technology to enhance farm productivity and sustainability.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {techSolutions.map((solution, i) => (
                  <span
                    key={solution}
                    className="px-4 py-2 bg-green-50 dark:bg-green-900/30 text-xs font-medium text-green-700 dark:text-green-300 rounded-xl border border-green-100/50 dark:border-green-800/30 text-center group-hover:bg-green-100 dark:group-hover:bg-green-800/50 group-hover:text-green-600 dark:group-hover:text-green-300 transition-all backdrop-blur-sm"
                  >
                    {solution}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
