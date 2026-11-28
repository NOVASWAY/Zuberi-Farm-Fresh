"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { Leaf, CheckCircle2 } from "lucide-react"

const values = [
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Fresh",
    text: "Harvested at peak ripeness for maximum flavor and nutrition.",
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "Sustainable",
    text: "Environmentally conscious farming practices that protect our land.",
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Quality",
    text: "Premium produce grown with expertise and attention to detail.",
  },
]

export function About() {
  const { ref, isVisible } = useScrollReveal({ triggerOnce: true, threshold: 0.1 })

  const revealClass = (delay = "") =>
    `reveal ${isVisible ? "visible" : ""} reveal-up ${delay}`.trim()

  return (
    <section id="about" className="py-16 md:py-28 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -z-10 top-0 right-0 w-[500px] h-[500px] rounded-full bg-green-100/40 dark:bg-green-800/20 blur-[100px] animate-float" aria-hidden="true" />
      <div className="absolute -z-10 bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-amber-100/30 dark:bg-amber-900/20 blur-[100px] animate-float-reverse animation-delay-[2000ms]" aria-hidden="true" />

      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div ref={ref} className={revealClass()}>
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-30 animate-pulse" />
              <div className="relative rounded-2xl overflow-hidden border border-green-100 dark:border-green-800/50 shadow-2xl shadow-green-500/10">
                <div className="aspect-video bg-green-100 dark:bg-green-900/30">
                  <svg
                    className="w-full h-full text-green-300/40 dark:text-green-700/20"
                    viewBox="0 0 800 450"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern
                        id="field"
                        x="0"
                        y="0"
                        width="60"
                        height="60"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M60 0 L0 0 0 60"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1}
                        />
                        <circle
                          cx="30"
                          cy="30"
                          r="4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1}
                        />
                      </pattern>
                    </defs>
                    <rect width="800" height="450" fill="url(#field)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-6" ref={ref} className={revealClass("reveal-delay-1")}>
            <span className="inline-flex items-center gap-2 rounded-full bg-green-50/80 dark:bg-green-900/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-green-700 dark:text-green-300 border border-green-100/50 dark:border-green-800/30 backdrop-blur-sm">
              <Leaf className="w-3 h-3" />
              Our Story
            </span>

            <h2 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-green-800 dark:text-white mb-6 leading-tight">
              About Our Farm
            </h2>
            <p className="text-lg text-green-600 dark:text-green-400 leading-relaxed max-w-lg">
              Established in 2020, Zuberi Fresh Farm is a premium horticulture farm dedicated to growing the highest
              quality vegetables and fruits using sustainable farming practices. Our fields are tended with care, and
              every harvest reflects our commitment to freshness, flavor, and the land we steward.
            </p>

            <div className="space-y-4 pt-4">
              {values.map((item, i) => (
                <div
                  key={item.title}
                  className={`reveal ${isVisible ? "visible" : ""} reveal-up reveal-delay-3 flex items-start gap-3`}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 dark:bg-green-800/40 flex items-center justify-center text-green-600 dark:text-green-400 shadow-sm shadow-green-500/20">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-green-800 dark:text-green-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-green-600 dark:text-green-400">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
