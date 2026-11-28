"use client"

import { useEffect, useState } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { Leaf, Sparkles } from "lucide-react"

export function Hero() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { ref, isVisible } = useScrollReveal({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section className="relative min-h-[90vh] sm:min-h-[100vh] flex flex-col items-center justify-center overflow-hidden px-4 pt-16 pb-12">
      {/* Decorative floating elements behind content */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-green-100/60 dark:bg-green-800/30 blur-[120px] animate-float opacity-60"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/6 right-1/6 w-[500px] h-[500px] rounded-full bg-amber-100/50 dark:bg-amber-900/20 blur-[120px] animate-float-reverse opacity-50 animation-delay-[2000ms]"
          aria-hidden="true"
        />
        <div
          className="absolute top-2/5 right-1/5 w-[300px] h-[300px] rounded-full bg-red-100/40 dark:bg-red-900/20 blur-[80px] animate-float opacity-40 animation-delay-[4000ms]"
          aria-hidden="true"
        />
      </div>

      <div className="container px-4 mx-auto flex flex-col items-center text-center z-10">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up mb-8`}>
          <div className="inline-flex items-center gap-2 rounded-full bg-green-50/80 dark:bg-green-900/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-green-700 dark:text-green-300 border border-green-100/50 dark:border-green-800/30 backdrop-blur-sm">
            <Leaf className="w-3 h-3" />
            Since 2020 &bull; Sustainable Farming
          </div>
        </div>

        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up reveal-delay-1 mb-6`}>
          <h1 className="inline-block text-5xl sm:text-6xl md:text-7xl font-bold font-serif tracking-tight text-green-800 dark:text-white leading-tight">
            Zuberi <span className="text-transparent bg-clip-text text-gradient">Fresh Farm</span>
          </h1>
          <div className="relative -mt-2 mb-6">
            <span className="absolute -bottom-px left-1/2 -translate-x-1/2 w-24 h-1.5 bg-gradient-to-r from-transparent via-green-500 to-transparent rounded-full shadow-lg shadow-green-500/40"></span>
          </div>
        </div>

        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up reveal-delay-2 mb-10 max-w-2xl`}>
          <p className="text-lg sm:text-xl md:text-2xl text-green-600 dark:text-green-300 leading-relaxed font-light">
            Growing premium vegetables and fruits with care — from our soil to your table.
          </p>
        </div>

        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up reveal-delay-3`}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#products"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-br from-green-600 via-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-2xl shadow-lg shadow-green-500/30 transition-all hover:shadow-xl hover:-translate-y-1 btn-glow"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Explore Products <span className="h-4 w-4 group-hover:translate-x-1 transition-transform">▸</span>
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 glass rounded-2xl text-green-700 dark:text-green-300 font-semibold border border-green-200 dark:border-green-700/50 hover:bg-green-50 dark:hover:bg-green-900/30 transition-all"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              About Us
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up reveal-delay-4 mt-12`}>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-medium text-green-500 dark:text-green-400 tracking-widest uppercase">Scroll to explore</span>
            <div className="w-1 h-12 bg-green-200 dark:bg-green-800/50 rounded-full relative overflow-hidden">
              <span className="scroll-dot absolute top-0 left-1/2 -translate-x-1/2"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade overlay for mobile */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none z-20 sm:hidden" />
    </section>
  )
}
