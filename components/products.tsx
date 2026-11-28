"use client"

import { productCategories } from "@/lib/product-data"
import Image from "next/image"
import Link from "next/link"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowRight } from "lucide-react"

export function Products() {
  const { ref, isVisible } = useScrollReveal({ triggerOnce: true, threshold: 0.1 })

  const revealClass = (delay = "") =>
    `reveal ${isVisible ? "visible" : ""} reveal-up ${delay}`.trim()

  return (
    <section id="products" className="py-16 md:py-28 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -z-10 top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-green-100/40 dark:bg-green-800/20 blur-[120px] animate-float" aria-hidden="true" />
      <div className="absolute -z-10 bottom-0 right-1/5 w-[500px] h-[500px] rounded-full bg-amber-100/30 dark:bg-amber-900/20 blur-[120px] animate-float-reverse animation-delay-[2000ms]" aria-hidden="true" />

      <div className="container px-4 md:px-6 mx-auto">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up mb-12 text-center max-w-3xl mx-auto`}>
          <span className="inline-flex items-center gap-2 rounded-full bg-green-50/80 dark:bg-green-900/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-green-700 dark:text-green-300 border border-green-100/50 dark:border-green-800/30 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Fresh Harvest
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-green-800 dark:text-white mt-4 mb-6 leading-tight">
            Our Fresh Products
          </h2>
          <p className="text-lg text-green-600 dark:text-green-400 leading-relaxed">
            Discover our wide range of fresh vegetables, fruits, and seedlings grown with care.
          </p>
        </div>

        {/* Product Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
          {productCategories.map((category) => (
            <Link
              key={category.id}
              href={`/products/category/${category.id}/`}
              className={`glass-card hover-lift group relative overflow-hidden border border-green-100/50 dark:border-green-800/30`}
            >
              {/* Decorative top glow */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-green-500 via-emerald-500 to-green-500 group-hover:from-emerald-400 group-hover:to-green-400 transition-colors" />

              <div className="p-8 pt-6 text-center">
                {/* Category Icon */}
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-50 dark:bg-green-800/30 flex items-center justify-center text-3xl text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-green-500/15">
                  {category.icon}
                </div>

                {/* Category Name */}
                <h3 className="text-2xl font-bold mb-2 text-green-800 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-300 transition-colors">
                  {category.name}
                </h3>

                {/* Category Description */}
                <p className="text-green-600 dark:text-green-400 mb-6 text-sm leading-relaxed">
                  {category.description}
                </p>

                {/* Product Count */}
                <div className="flex items-center justify-center gap-2 text-xs font-medium text-green-500 dark:text-green-500 mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  {category.products.length} product{category.products.length !== 1 ? "s" : ""} available
                </div>

                {/* Featured Products Preview */}
                <div className="flex justify-center space-x-2 mb-8">
                  {category.products.slice(0, 3).map((product, index) => (
                    <div
                      key={index}
                      className="relative w-9 h-9 rounded-full overflow-hidden border border-green-200 dark:border-green-700 bg-green-100 dark:bg-green-800 shadow-sm"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="36px"
                        loading="lazy"
                      />
                    </div>
                  ))}
                  {category.products.length > 3 && (
                    <div className="w-9 h-9 rounded-full bg-green-100 dark:bg-green-800 flex items-center justify-center text-xs font-semibold text-green-600 dark:text-green-400 shadow-sm border border-green-200 dark:border-green-700">
                      +{category.products.length - 3}
                    </div>
                  )}
                </div>

                {/* View Products Button */}
                <div className="group-hover:opacity-100 opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-1.5 px-5 py-2 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 text-xs font-semibold rounded-full hover:bg-green-600 hover:text-white transition-all">
                    View All <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} reveal-up reveal-delay-2 mt-14 text-center`}>
          <Link
            href="/products/"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-gradient-to-br from-green-600 via-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-2xl shadow-lg shadow-green-500/30 transition-all hover:shadow-xl hover:-translate-y-1 btn-glow"
          >
            Explore All Products <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
