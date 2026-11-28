import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Proprietors } from "@/components/proprietors"
import { Products } from "@/components/products"
import { Services } from "@/components/services"
import { Footer } from "@/components/footer"
import { BackgroundEffects } from "@/components/BackgroundEffects"

export default function Home() {
  return (
    <div className="relative isolate min-h-screen">
      <BackgroundEffects />
      <div className="relative z-10 flex min-h-screen flex-col text-foreground">
        <Navbar />
        <main className="flex-grow flex flex-col">
          <Hero />
          <About />
          <Proprietors />
          <Products />
          <Services />
        </main>
        <Footer />
      </div>
    </div>
  )
}
