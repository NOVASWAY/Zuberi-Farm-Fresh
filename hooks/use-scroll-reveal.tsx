"use client"

import { useEffect, useState, useRef, useCallback } from "react"

/**
 * useScrollReveal
 * Animates an element into view when it enters the viewport.
 * Works on all devices (mobile included) and respects prefers-reduced-motion.
 */
export function useScrollReveal(options?: {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}) {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const { threshold = 0.12, rootMargin = "0px 0px -10% 0px", triggerOnce = true } = options || {}

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries
      if (entry.isIntersecting) {
        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (prefersReduced) {
          setIsVisible(true)
        } else {
          setIsVisible(true)
        }
        if (triggerOnce) {
          observerRef.current?.disconnect()
        }
      } else if (!triggerOnce) {
        setIsVisible(false)
      }
    },
    [threshold, triggerOnce]
  )

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Reduced motion -> reveal immediately without observing
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(handleObserver, {
      threshold,
      rootMargin,
    })
    observerRef.current = observer
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [handleObserver, threshold, rootMargin, triggerOnce])

  return { ref: elementRef, isVisible }
}
