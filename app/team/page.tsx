"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Linkedin, Mail } from "lucide-react"
import { ScrollToTop } from "@/components/scroll-to-top"

const team = [
  {
    name: "Moetaz Haddeoui",
    role: "CEO & Fondateur",
    image: "/placeholder.svg?height=400&width=400&key=iq09v",
    bio: "Visionnaire passionné par l'innovation technologique avec plus de 15 ans d'expérience dans l'IT.",
    linkedin: "#",
    email: "moetaz@diginov.tn",
  },
  {
    name: "Sarah Ben Amor",
    role: "CTO & Responsable Développement",
    image: "/placeholder.svg?height=400&width=400&key=u32zc",
    bio: "Experte en architectures cloud et développement full-stack avec certifications AWS et Azure.",
    linkedin: "#",
    email: "sarah@diginov.tn",
  },
  {
    name: "Karim Mansouri",
    role: "Lead Cybersécurité",
    image: "/placeholder.svg?height=400&width=400&key=hd0a6",
    bio: "Expert en pentesting et audit de sécurité, certifié CISSP et CEH.",
    linkedin: "#",
    email: "karim@diginov.tn",
  },
  {
    name: "Amira Jebali",
    role: "Responsable Infrastructure",
    image: "/placeholder.svg?height=400&width=400&key=s5izj",
    bio: "Spécialiste réseaux et systèmes avec certifications Cisco CCNP et CCIE.",
    linkedin: "#",
    email: "amira@diginov.tn",
  },
  {
    name: "Mohamed Trabelsi",
    role: "Expert VoIP",
    image: "/placeholder.svg?height=400&width=400&key=y7lbk",
    bio: "Ingénieur télécom spécialisé en solutions Asterisk et architectures VoIP complexes.",
    linkedin: "#",
    email: "mohamed@diginov.tn",
  },
  {
    name: "Leila Gharbi",
    role: "Chef de Projet",
    image: "/placeholder.svg?height=400&width=400&key=d8mxl",
    bio: "Gestion de projets IT agiles, certifiée PMP et Scrum Master.",
    linkedin: "#",
    email: "leila@diginov.tn",
  },
  {
    name: "Youssef Khelifi",
    role: "Développeur Senior",
    image: "/placeholder.svg?height=400&width=400&key=h1pye",
    bio: "Full-stack developer passionné par React, Node.js et les architectures microservices.",
    linkedin: "#",
    email: "youssef@diginov.tn",
  },
  {
    name: "Nour Ben Salem",
    role: "UX/UI Designer",
    image: "/placeholder.svg?height=400&width=400&key=w7qta",
    bio: "Designer créative spécialisée en expérience utilisateur et design systems.",
    linkedin: "#",
    email: "nour@diginov.tn",
  },
]

function AnimatedSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Notre <span className="text-[#00c4b8]">Équipe</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed text-pretty">
              Des experts passionnés et engagés dans la réussite de vos projets technologiques
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <AnimatedSection key={member.name}>
                <motion.div whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
                  <Card className="bg-white border-gray-200 overflow-hidden group hover:border-[#00c4b8] hover:shadow-xl transition-all h-full">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-[#00c4b8] transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-[#00c4b8] text-sm font-semibold mb-3">{member.role}</p>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                      <div className="flex items-center gap-3">
                        <a
                          href={member.linkedin}
                          className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#00c4b8] hover:border-[#00c4b8] hover:shadow-md transition-all"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                        <a
                          href={`mailto:${member.email}`}
                          className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#00c4b8] hover:border-[#00c4b8] hover:shadow-md transition-all"
                          aria-label="Email"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
