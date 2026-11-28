"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { Menu, X, ChevronRight } from "lucide-react"

const navItems = [
  { label: "About", id: "about" },
  { label: "Proprietors", id: "proprietors" },
  { label: "Products", href: "/products/" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
]

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-12% 0% -60% 0%",
      threshold: 0,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id)
        }
      })
    }, observerOptions)

    navItems.forEach((item) => {
      if (item.id) {
        const el = document.getElementById(item.id)
        if (el) observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [])

  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    preventDefault = true
  ) => {
    if (preventDefault) e.preventDefault()
    closeMenu()
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      handleNavClick(e, href.slice(1))
    }
  }

  return (
    <header
      ref={menuRef}
      className={`sticky top-0 z-50 w-full border-b ${
        scrolled
          ? "shadow-sm bg-white/85 dark:bg-green-950/85 backdrop-blur-md border-border/60"
          : "bg-white/80 dark:bg-green-950/80 backdrop-blur-sm border-border"
      } transition-all duration-300`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 rounded-full bg-green-500/20 group-hover:bg-green-500/35 transition-colors"></div>
            <div className="relative flex items-center justify-center w-full h-full">
              <div className="w-5 h-5 bg-gradient-to-br from-green-500 via-green-600 to-emerald-500 rounded-sm rotate-45 shadow-lg shadow-green-500/30"></div>
            </div>
          </div>
          <span className="font-serif text-xl sm:text-lg font-bold tracking-tight text-green-800 dark:text-green-300">
            Zuberi Fresh
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 md:gap-6">
          {navItems.map((item) => {
            const isActive = activeId === item.id
            const isExternal = item.href && item.href.startsWith("/")
            const Comp = isExternal ? Link : "a"
            return (
              <Comp
                key={item.label}
                href={item.href || `#${item.id}`}
                onClick={(e) => {
                  if (item.href && item.href.startsWith("/")) return
                  handleNavClick(e, item.id)
                }}
                className={`relative px-3 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "text-green-600 dark:text-green-300"
                    : "text-green-600/70 dark:text-green-400/70 hover:text-green-600 dark:hover:text-green-300"
                }`}
              >
                <span className="underline-reveal">{item.label}</span>
                {isActive && (
                  <span className="absolute -bottom-[3px] left-0 right-0 h-[2px] bg-green-600 dark:bg-green-400 rounded-full animate-in"></span>
                )}
              </Comp>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2.5 rounded-lg text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-800/30 transition-colors"
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link
            href="/products/"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg shadow-md shadow-green-500/25 transition-all hover:shadow-lg hover:-translate-y-0.5 btn-glow"
          >
            Explore <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="md:hidden absolute left-0 right-0 w-full bg-white dark:bg-green-950 border-b border-border/50 backdrop-blur-md"
          ref={menuRef}
        >
          <nav className="container mx-auto flex flex-col px-4 py-6 space-y-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              const isExternal = item.href && item.href.startsWith("/")
              const Comp = isExternal ? Link : "a"
              return (
                <Comp
                  key={item.label}
                  href={item.href || `#${item.id}`}
                  onClick={(e) => {
                    setIsMenuOpen(false)
                    if (item.href && item.href.startsWith("/")) return
                    handleNavClick(e, item.id)
                  }}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-green-50 dark:bg-green-800/30 text-green-700 dark:text-green-300 shadow-sm"
                      : "text-green-600/70 dark:text-green-400/70 hover:bg-green-50 dark:hover:bg-green-800/20 hover:text-green-700 dark:hover:text-green-300"
                  }`}
                >
                  <span className="underline-reveal">{item.label}</span>
                  {isExternal && <ChevronRight className="h-4 w-4 text-green-400 ml-auto" />}
                </Comp>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
