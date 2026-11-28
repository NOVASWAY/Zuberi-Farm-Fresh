"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const proprietors = [
  {
    name: "Njeri Njau",
    role: "Co-Founder & Managing Director",
    description:
      "With a Master's degree in Agronomy and a passion for sustainable agriculture, Njeri oversees the farm operations and ensures the highest quality standards for all our produce.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-04-01%20at%2012.46.11-Ds6VLvcK56ujysxwx8cWGC7JcvF4x5.jpeg",
  },
  {
    name: "Cyrus Kagotho Muigai",
    role: "Co-Founder & Technology Director",
    description:
      "Cyrus specializes in agricultural technology, implementing advanced irrigation systems and energy-efficient solutions that optimize farm productivity while conserving resources.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-04-01%20at%2012.45.38-N9ZgLTsrveNASulzDxCyb3CdIIc3P4.jpeg",
  },
]

export function Proprietors() {
  const { ref, isVisible } = useScrollReveal({ triggerOnce: true, threshold: 0.1 })

  const revealClass = (delay = "") =>
    `reveal ${isVisible ? "visible" : ""} reveal-up ${delay}`.trim()

  return (
    <section id="proprietors" className="py-16 md:py-28 bg-green-50 dark:bg-green-900/30 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -z-10 top-1/4 left-1/10 w-[500px] h-[500px] rounded-full bg-green-100/40 dark:bg-green-800/20 blur-[100px] animate-float animation-delay-[1000ms]" aria-hidden="true" />
      <div className="absolute -z-10 bottom-1/5 right-1/10 w-[400px] h-[400px] rounded-full bg-amber-100/30 dark:bg-amber-900/20 blur-[100px] animate-float-reverse animation-delay-[3000ms]" aria-hidden="true" />

      <div className="container px-4 md:px-6 mx-auto">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up mb-12 text-center`}>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-green-900/40 px-4 py-1.5 text-xs font-semibold tracking-wide text-green-700 dark:text-green-300 border border-green-200/50 dark:border-green-800/30 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Meet the Team
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-green-800 dark:text-white mt-4 mb-6 leading-tight">
            Meet Our Proprietors
          </h2>
          <p className="text-lg text-green-600 dark:text-green-400 max-w-xl mx-auto leading-relaxed">
            Together, they bring agronomy expertise and technology leadership to grow Zuberi Fresh Farm.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-4xl mx-auto">
          {proprietors.map((proprietor, index) => (
            <div
              key={proprietor.name}
              ref={ref}
              className={`glass-card hover-lift group ${isVisible ? "visible" : ""} reveal-up reveal-delay-${index === 0 ? "1" : "2"} relative overflow-hidden`}
            >
              {/* Decorative shine on card */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />
              <div className="relative z-10 p-6">
                <div className="relative w-48 h-48 mb-6 rounded-full overflow-hidden border-4 border-green-200 dark:border-green-700 shadow-xl shadow-green-500/20 image-shine">
                  <img
                    src={proprietor.image || "/placeholder.svg"}
                    alt={proprietor.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-sm font-medium">Tap to view</span>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-green-800 dark:text-white mb-1">
                  {proprietor.name}
                </h3>
                <p className="text-green-600 dark:text-green-400 mb-4 font-medium">
                  {proprietor.role}
                </p>
                <p className="text-green-700 dark:text-green-300 leading-relaxed text-sm">
                  {proprietor.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up reveal-delay-3 mt-12 text-center`}>
          <p className="text-lg text-green-600 dark:text-green-400 leading-relaxed max-w-2xl mx-auto italic">
            Shared vision, freshest produce, and sustainable farming for our community.
          </p>
        </div>
      </div>
    </section>
  )
}
