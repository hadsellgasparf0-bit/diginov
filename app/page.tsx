"use client"

import type React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingParticles } from "@/components/floating-particles"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code2, Shield, Network, Phone, ArrowRight, Star, TrendingUp, Users, Award } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Code2,
    title: "Développement sur-mesure",
    description: "Applications web, mobile et desktop adaptées à vos besoins spécifiques.",
    gradient: "from-[#00f2ea] to-[#00c4b8]",
  },
  {
    icon: Shield,
    title: "Cybersécurité",
    description: "Pentest, audit de sécurité et formation pour protéger vos systèmes.",
    gradient: "from-[#00c4b8] to-[#00f2ea]",
  },
  {
    icon: Network,
    title: "Infrastructure Réseaux",
    description: "Conception et déploiement d'infrastructures réseaux performantes.",
    gradient: "from-[#00f2ea] to-[#0ea5e9]",
  },
  {
    icon: Phone,
    title: "VoIP & Téléphonie IP",
    description: "Solutions Asterisk, FreePBX et Call Centers pour votre entreprise.",
    gradient: "from-[#0ea5e9] to-[#00f2ea]",
  },
]

const stats = [
  { value: "50+", label: "Projets réalisés", icon: TrendingUp },
  { value: "10+", label: "Années d'expérience", icon: Award },
  { value: "100%", label: "Satisfaction client", icon: Star },
  { value: "30+", label: "Clients satisfaits", icon: Users },
]

const recentProjects = [
  {
    title: "Plateforme E-commerce",
    category: "Développement",
    image: "/modern-ecommerce-platform.jpg",
    description: "Solution complète de commerce électronique avec paiement sécurisé.",
  },
  {
    title: "Audit de Sécurité Bancaire",
    category: "Cybersécurité",
    image: "/cybersecurity-audit-banking.jpg",
    description: "Pentest complet et recommandations de sécurité pour institution financière.",
  },
  {
    title: "Infrastructure Cloud",
    category: "Réseaux",
    image: "/cloud-infrastructure-network.jpg",
    description: "Migration vers infrastructure cloud haute disponibilité.",
  },
  {
    title: "Call Center Asterisk",
    category: "VoIP",
    image: "/call-center-voip-system.jpg",
    description: "Déploiement d'une solution call center avec 50+ agents.",
  },
]

const partners = [
  { name: "Orange", logo: "/orange-abstract-logo.png" },
  { name: "Ooredoo", logo: "/ooredoo-logo.png" },
  { name: "BIAT", logo: "/biat-bank-logo.jpg" },
  { name: "Attijari Bank", logo: "/attijari-bank-logo.jpg" },
  { name: "Microsoft", logo: "/microsoft-logo.png" },
  { name: "Cisco", logo: "/cisco-logo.png" },
  { name: "Fortinet", logo: "/fortinet-logo.png" },
  { name: "Dell", logo: "/dell-logo.jpg" },
]

const testimonials = [
  {
    name: "Ahmed Ben Salem",
    role: "Directeur IT, BIAT",
    content:
      "Diginov Engineering a transformé notre infrastructure IT. Leur expertise en cybersécurité est remarquable.",
    rating: 5,
  },
  {
    name: "Sonia Trabelsi",
    role: "CEO, TechStart",
    content:
      "Une équipe professionnelle qui a livré notre application mobile dans les délais avec une qualité exceptionnelle.",
    rating: 5,
  },
  {
    name: "Karim Mansour",
    role: "Manager, Ooredoo",
    content: "Leur solution VoIP a amélioré notre productivité de 40%. Je recommande vivement leurs services.",
    rating: 5,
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

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <FloatingParticles />
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00c4b8]/5 via-transparent to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">
                <span className="text-gray-900">Diginov </span>
                <span className="bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] bg-clip-text text-transparent">
                  Engineering
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-2xl md:text-3xl text-gray-700 mb-8 font-light text-balance"
            >
              Innover. Sécuriser. Connecter.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto text-pretty"
            >
              Solutions innovantes en développement sur-mesure, cybersécurité, infrastructure réseaux et VoIP pour
              propulser votre entreprise vers le futur.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white hover:shadow-lg font-semibold text-lg px-8 transition-all group"
                >
                  Démarrer un projet
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#00c4b8] text-[#00c4b8] hover:bg-[#00c4b8]/10 font-semibold text-lg px-8 bg-transparent"
                >
                  Nos services
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
                Nos <span className="text-[#00c4b8]">Services</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto text-pretty">
                Des solutions complètes pour tous vos besoins technologiques
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <AnimatedSection key={service.title}>
                <motion.div whileHover={{ scale: 1.05, y: -5 }} transition={{ duration: 0.3 }}>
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
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative bg-gradient-to-b from-transparent via-gray-50 to-transparent">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <motion.div key={stat.label} whileHover={{ scale: 1.05 }} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-white border-2 border-[#00c4b8] flex items-center justify-center shadow-md">
                      <stat.icon className="h-8 w-8 text-[#00c4b8]" />
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-[#00c4b8] mb-2">{stat.value}</div>
                  <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
                Derniers <span className="text-[#00c4b8]">Projets</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto text-pretty">Découvrez nos réalisations récentes</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentProjects.map((project, index) => (
              <AnimatedSection key={project.title}>
                <motion.div whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
                  <Card className="bg-white border-gray-200 shadow-md overflow-hidden group hover:border-[#00c4b8] hover:shadow-xl transition-all h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60" />
                      <Badge className="absolute top-4 left-4 bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white border-0">
                        {project.category}
                      </Badge>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#00c4b8] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                    </div>
                  </Card>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <div className="text-center mt-12">
              <Link href="/projects">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#00c4b8] text-[#00c4b8] hover:bg-[#00c4b8]/10 group bg-transparent"
                >
                  Voir tous les projets
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 relative bg-gradient-to-b from-transparent via-gray-50 to-transparent">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
                Nos <span className="text-[#00c4b8]">Partenaires</span>
              </h2>
              <p className="text-gray-600 text-lg">Ils nous font confiance</p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
              {partners.map((partner) => (
                <motion.div key={partner.name} whileHover={{ scale: 1.1 }} className="flex items-center justify-center">
                  <div className="w-full h-24 rounded-lg bg-white border border-gray-200 flex items-center justify-center p-4 hover:border-[#00c4b8] hover:shadow-lg transition-all group grayscale hover:grayscale-0">
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
                Ce que disent nos <span className="text-[#00c4b8]">clients</span>
              </h2>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <Carousel className="max-w-5xl mx-auto">
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <Card className="bg-white border-gray-200 shadow-md p-6 h-full">
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-[#00c4b8] text-[#00c4b8]" />
                        ))}
                      </div>
                      <p className="text-gray-700 mb-6 leading-relaxed text-pretty">"{testimonial.content}"</p>
                      <div>
                        <p className="text-gray-900 font-semibold">{testimonial.name}</p>
                        <p className="text-gray-600 text-sm">{testimonial.role}</p>
                      </div>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="border-[#00c4b8] text-[#00c4b8] hover:bg-[#00c4b8]/10" />
              <CarouselNext className="border-[#00c4b8] text-[#00c4b8] hover:bg-[#00c4b8]/10" />
            </Carousel>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Card className="bg-gradient-to-r from-[#00f2ea]/10 to-[#00c4b8]/10 border-[#00c4b8] p-12 md:p-16 text-center shadow-lg">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
                Prêt à transformer votre entreprise ?
              </h2>
              <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto text-pretty">
                Contactez-nous dès aujourd'hui pour discuter de votre projet et découvrir comment nous pouvons vous
                aider.
              </p>
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white hover:shadow-lg font-semibold text-lg px-8 transition-all group"
                >
                  Contactez-nous
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  )
}
