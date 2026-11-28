"use client"

import { useState } from "react"
import { ChevronDown, X, Phone, Mail, MapPin, Instagram, Facebook, X as XIcon } from "lucide-react"

const contacts = [
  {
    name: "Njeri Njau",
    phone: "0725260264",
  },
  {
    name: "Cyrus Kagotho Muigai",
    phone: "0722134020",
  },
]

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com", icon: <Instagram className="w-5 h-5" /> },
  { name: "Facebook", href: "https://facebook.com", icon: <Facebook className="w-5 h-5" /> },
  { name: "X (Twitter)", href: "https://x.com", icon: <XIcon className="w-5 h-5" /> },
  { name: "YouTube", href: "https://youtube.com", icon: <X className="w-5 h-5" /> },
]

export function Footer() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const openWhatsApp = (phone: string) => {
    const formattedPhone = phone.startsWith("+") ? phone : `+254${phone.substring(1)}`
    window.open(`https://wa.me/${formattedPhone}`, "_blank")
    setIsContactModalOpen(false)
  }

  return (
    <footer id="contact" className="relative bg-green-950 dark:bg-green-950 py-16 md:py-24 overflow-hidden">
      {/* Top decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-green-500/10 blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,_transparent_0%,_hsl(var(--background))_60%)]" aria-hidden="true" />

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 md:gap-16 mb-14">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-full bg-green-500/20"></div>
                <div className="relative flex items-center justify-center w-full h-full">
                  <div className="w-4 h-4 bg-green-400 rounded-sm rotate-45"></div>
                </div>
              </div>
              <span className="font-serif text-lg font-bold tracking-tight text-green-300">
                Zuberi Fresh
              </span>
            </div>
            <p className="text-green-400/70 text-sm leading-relaxed max-w-xs">
              Premium vegetables and fruits grown with care using sustainable farming practices.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-green-900/50 flex items-center justify-center text-green-400 hover:bg-green-500 hover:text-white transition-all group"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold font-serif mb-6 text-lg">Contact</h3>
            <div className="space-y-4">
              {contacts.map((contact, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900/50 flex items-center justify-center text-green-400 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-green-300 text-sm font-medium">{contact.name}</p>
                    <p className="text-green-400/70 text-sm">
                      <a
                        href={`https://wa.me/+254${contact.phone.substring(1)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white underline underline-offset-2 transition-colors"
                        onClick={() => openWhatsApp(contact.phone)}
                      >
                        {contact.phone}
                      </a>
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-3 mt-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900/50 flex items-center justify-center text-green-400 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <p className="text-green-400/70 text-sm">Kambiti, Murang'a County, Kenya</p>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold font-serif mb-6 text-lg">Quick Links</h3>
            <div className="space-y-3">
              {[
                { label: "About", href: "#about" },
                { label: "Products", href: "#products" },
                { label: "Services", href: "#services" },
                { label: "Proprietors", href: "#proprietors" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-green-400/70 text-sm hover:text-green-300 transition-colors underline underline-offset-4"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold font-serif mb-6 text-lg">Join Our List</h3>
            <p className="text-green-400/70 text-sm mb-4">
              Get farm updates and seasonal offers.
            </p>
            <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 px-4 py-3 rounded-xl bg-green-900/50 border border-green-800/50 text-sm text-white placeholder-green-500/50 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-green-500 hover:bg-green-400 text-white rounded-xl font-medium text-sm transition-all shadow-lg shadow-green-500/25 hover:-translate-y-0.5"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-green-800/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-green-400/60 text-sm">
              &copy; {new Date().getFullYear()} Zuberi Fresh Farm. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-green-500/60">
              <a href="/" className="hover:text-green-300 transition-colors">Privacy</a>
              <span className="w-px h-3 bg-green-800/50 mx-1" aria-hidden="true" />
              <a href="/" className="hover:text-green-300 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
