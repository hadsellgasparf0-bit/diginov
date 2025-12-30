"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ScrollToTop } from "@/components/scroll-to-top"

const partners = [
  { name: "Orange Tunisie", logo: "/orange-abstract-logo.png", category: "Télécommunications" },
  { name: "Ooredoo", logo: "/ooredoo-logo.png", category: "Télécommunications" },
  { name: "BIAT", logo: "/biat-bank-logo.jpg", category: "Banque" },
  { name: "Attijari Bank", logo: "/attijari-bank-logo.jpg", category: "Banque" },
  { name: "Amen Bank", logo: "/placeholder.svg?height=120&width=200&key=c87vk", category: "Banque" },
  { name: "Microsoft", logo: "/microsoft-logo.png", category: "Technologie" },
  { name: "Cisco", logo: "/cisco-logo.png", category: "Réseaux" },
  { name: "Fortinet", logo: "/fortinet-logo.png", category: "Cybersécurité" },
  { name: "Dell Technologies", logo: "/dell-logo.jpg", category: "Hardware" },
  { name: "HP Enterprise", logo: "/placeholder.svg?height=120&width=200&key=d6wze", category: "Hardware" },
  { name: "TTS", logo: "/placeholder.svg?height=120&width=200&key=iojdx", category: "IT Services" },
  { name: "Topnet", logo: "/placeholder.svg?height=120&width=200&key=a4ljc", category: "Internet" },
  { name: "GlobalNet", logo: "/placeholder.svg?height=120&width=200&key=v1t1o", category: "Internet" },
  { name: "STB", logo: "/placeholder.svg?height=120&width=200&key=k8uxc", category: "Banque" },
  { name: "BNA", logo: "/placeholder.svg?height=120&width=200&key=e28go", category: "Banque" },
  { name: "Zitouna Bank", logo: "/placeholder.svg?height=120&width=200&key=a37cj", category: "Banque" },
  { name: "Tunisie Telecom", logo: "/placeholder.svg?height=120&width=200&key=d2d7p", category: "Télécommunications" },
  { name: "AWS", logo: "/placeholder.svg?height=120&width=200&key=qkubw", category: "Cloud" },
  { name: "Google Cloud", logo: "/placeholder.svg?height=120&width=200&key=b3yjh", category: "Cloud" },
  { name: "Azure", logo: "/placeholder.svg?height=120&width=200&key=zr0c6", category: "Cloud" },
]

function AnimatedSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </div>
  )
}

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Nos <span className="text-[#00c4b8]">Partenaires</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed text-pretty">
              Ils nous font confiance pour leurs projets technologiques et leur transformation digitale
            </p>
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {partners.map((partner, index) => (
                <div
                  key={partner.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="group"
                >
                  <div className="relative h-32 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center p-6 hover:border-[#00c4b8] hover:shadow-lg transition-all grayscale hover:grayscale-0">
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4 rounded-xl">
                      <div className="text-center">
                        <p className="text-gray-900 text-sm font-semibold">{partner.name}</p>
                        <p className="text-[#00c4b8] text-xs">{partner.category}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  )
}
