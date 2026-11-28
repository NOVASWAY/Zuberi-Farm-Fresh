"use client"

import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowDown, ArrowUpRight, Leaf } from "lucide-react"

export function Hero() {
  const { ref, isVisible } = useScrollReveal({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="farm-hero relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden px-5 py-24 text-white sm:px-8 lg:px-12">
      <Image
        src="/images/zuberi-farm-hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="farm-hero__image object-cover"
        aria-hidden="true"
      />
      <div className="farm-hero__scrim" aria-hidden="true" />
      <div className="farm-hero__sunlight" aria-hidden="true" />
      <div className="farm-hero__contours" aria-hidden="true" />

      <div className="container relative z-10 mx-auto w-full max-w-screen-xl">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up max-w-3xl`}>
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-md">
            <Leaf className="size-4 text-[hsl(var(--farm-amber))]" aria-hidden="true" />
            Zuberi Fresh Farm <span className="text-white/50">/</span> Since 2020
          </div>

          <h1 className="max-w-4xl font-serif text-[clamp(3.5rem,8vw,7.25rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-white">
            Fresh from the <span className="farm-hero__headline-accent">heart of the farm.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-white/85 sm:text-xl md:text-2xl">
            Growing premium vegetables and fruits with care — from our soil to your table.
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href="#products"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-background px-7 py-4 font-semibold text-foreground shadow-[0_14px_40px_-16px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
            >
              Explore our harvest
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/5 px-7 py-4 font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
            >
              Get to know us
            </a>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/75">
            <span className="size-1.5 rounded-full bg-[hsl(var(--farm-amber))]" aria-hidden="true" />
            <span>Seasonal by nature</span>
            <span className="h-4 w-px bg-white/35" aria-hidden="true" />
            <span>Grown with care</span>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/20 px-6 py-4 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/80 sm:px-10">
        <span>01 <span className="mx-2 text-white/40">/</span> Field notes</span>
        <a href="#about" className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
          Scroll to explore <ArrowDown className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
