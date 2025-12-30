"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingParticles } from "@/components/floating-particles"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Code2,
  Shield,
  Network,
  Phone,
  Smartphone,
  Globe,
  Database,
  Lock,
  FileCheck,
  GraduationCap,
  Server,
  Wifi,
  Cable,
  Router,
  Headphones,
  PhoneCall,
  Users,
  Settings,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

const services = [
  {
    id: "development",
    icon: Code2,
    title: "Développement sur-mesure",
    description: "Solutions logicielles personnalisées pour répondre à vos besoins spécifiques.",
    gradient: "from-[#00f2ea] to-[#00c4b8]",
    services: [
      {
        icon: Globe,
        title: "Applications Web",
        description: "Sites web modernes, performants et responsive avec les dernières technologies.",
      },
      {
        icon: Smartphone,
        title: "Applications Mobile",
        description: "Apps iOS et Android natives ou cross-platform avec React Native et Flutter.",
      },
      {
        icon: Database,
        title: "Applications Desktop",
        description: "Logiciels desktop robustes pour Windows, macOS et Linux.",
      },
      {
        icon: Settings,
        title: "API & Microservices",
        description: "Architecture backend scalable avec API RESTful et GraphQL.",
      },
    ],
  },
  {
    id: "cybersecurity",
    icon: Shield,
    title: "Cybersécurité",
    description: "Protégez vos systèmes et données contre les menaces cybernétiques.",
    gradient: "from-[#00c4b8] to-[#00f2ea]",
    services: [
      {
        icon: Lock,
        title: "Tests d'intrusion (Pentest)",
        description: "Identification proactive des vulnérabilités de votre infrastructure.",
      },
      {
        icon: FileCheck,
        title: "Audit de Sécurité",
        description: "Évaluation complète de votre posture de sécurité informatique.",
      },
      {
        icon: Shield,
        title: "Mise en conformité",
        description: "Accompagnement pour les certifications ISO 27001, PCI-DSS, GDPR.",
      },
      {
        icon: GraduationCap,
        title: "Formation Sécurité",
        description: "Sensibilisation et formation de vos équipes aux bonnes pratiques.",
      },
    ],
  },
  {
    id: "infrastructure",
    icon: Network,
    title: "Infrastructure Réseaux",
    description: "Conception et gestion d'infrastructures réseaux performantes et sécurisées.",
    gradient: "from-[#00f2ea] to-[#0ea5e9]",
    services: [
      {
        icon: Server,
        title: "Architecture Réseau",
        description: "Conception d'infrastructures LAN, WAN et Data Center.",
      },
      {
        icon: Wifi,
        title: "Réseaux Sans Fil",
        description: "Déploiement de solutions Wi-Fi professionnelles haute performance.",
      },
      {
        icon: Cable,
        title: "Câblage Structuré",
        description: "Installation de câblage catégorie 6/6A et fibre optique.",
      },
      {
        icon: Router,
        title: "Équipements Cisco",
        description: "Fourniture et configuration d'équipements réseau Cisco et Fortinet.",
      },
    ],
  },
  {
    id: "voip",
    icon: Phone,
    title: "VoIP & Téléphonie IP",
    description: "Solutions de téléphonie IP et call centers pour optimiser vos communications.",
    gradient: "from-[#0ea5e9] to-[#00f2ea]",
    services: [
      {
        icon: PhoneCall,
        title: "Asterisk / FreePBX",
        description: "Déploiement de serveurs VoIP open source personnalisables.",
      },
      {
        icon: Headphones,
        title: "Call Centers",
        description: "Solutions complètes pour centres d'appels avec routage intelligent.",
      },
      {
        icon: Users,
        title: "Softphones & Intégrations",
        description: "Applications de téléphonie pour smartphones et intégration CRM.",
      },
      {
        icon: Settings,
        title: "Maintenance & Support",
        description: "Support technique 24/7 et maintenance préventive de vos systèmes.",
      },
    ],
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

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <FloatingParticles />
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
              Nos <span className="text-[#00c4b8]">Services</span>
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed text-pretty">
              Des solutions complètes et innovantes pour accompagner votre transformation digitale et sécuriser votre
              infrastructure technologique.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {services.map((service, index) => (
              <AnimatedSection key={service.id}>
                <motion.a href={`#${service.id}`} whileHover={{ scale: 1.05, y: -5 }} transition={{ duration: 0.3 }}>
                  <Card className="bg-white border-gray-200 shadow-md hover:border-[#00c4b8] hover:shadow-xl transition-all group h-full p-6">
                    <div
                      className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-md`}
                    >
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00c4b8] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                  </Card>
                </motion.a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services Sections */}
      {services.map((service, serviceIndex) => (
        <section key={service.id} id={service.id} className="py-20 relative">
          <div className="container mx-auto px-4">
            <AnimatedSection>
              <div className="text-center mb-12">
                <div className="flex justify-center mb-6">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg`}
                  >
                    <service.icon className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">{service.title}</h2>
                <p className="text-gray-700 text-lg max-w-3xl mx-auto text-pretty">{service.description}</p>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {service.services.map((subService, index) => (
                <AnimatedSection key={subService.title}>
                  <motion.div whileHover={{ scale: 1.03 }}>
                    <Card className="bg-gradient-to-br from-gray-50 to-white border-gray-200 p-6 h-full shadow-md hover:border-[#00c4b8] hover:shadow-lg transition-all group">
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}
                        >
                          <subService.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#00c4b8] transition-colors">
                            {subService.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">{subService.description}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection>
              <div className="text-center mt-12">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white hover:shadow-lg font-semibold group"
                  >
                    Demander un devis
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>

          {serviceIndex < services.length - 1 && <div className="mt-20 border-t border-gray-200" />}
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 relative bg-gradient-to-b from-transparent via-gray-50 to-transparent">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Card className="bg-gradient-to-r from-[#00f2ea]/10 to-[#00c4b8]/10 border-[#00c4b8] p-12 md:p-16 text-center shadow-lg">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">Un projet en tête ?</h2>
              <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto text-pretty">
                Discutons de vos besoins et trouvons ensemble la solution adaptée à votre entreprise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white hover:shadow-lg font-semibold text-lg px-8 group"
                  >
                    Nous contacter
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/projects">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-[#00c4b8] text-[#00c4b8] hover:bg-[#00c4b8]/10 font-semibold text-lg px-8 bg-transparent"
                  >
                    Voir nos projets
                  </Button>
                </Link>
              </div>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  )
}
