"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingParticles } from "@/components/floating-particles"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Target, Eye, Heart, CheckCircle2, Lightbulb, Users, Award, TrendingUp } from "lucide-react"

const timeline = [
  { year: "2014", title: "Fondation", description: "Création de Diginov Engineering à Tunis" },
  { year: "2016", title: "Expansion", description: "Lancement des services de cybersécurité" },
  { year: "2018", title: "Certification", description: "Certifications ISO 27001 et Cisco Partner" },
  { year: "2020", title: "Innovation", description: "Développement de solutions VoIP avancées" },
  { year: "2023", title: "Excellence", description: "Plus de 50 projets réalisés avec succès" },
  { year: "2025", title: "Leadership", description: "Leader régional en solutions IT intégrées" },
]

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Nous restons à la pointe des technologies émergentes pour offrir des solutions avant-gardistes.",
  },
  {
    icon: Users,
    title: "Orientation Client",
    description: "Les besoins de nos clients sont au centre de toutes nos actions et décisions.",
  },
  {
    icon: Award,
    title: "Qualité & Fiabilité",
    description: "Nous garantissons des solutions robustes, testées et performantes.",
  },
  {
    icon: Heart,
    title: "Intégrité",
    description: "Transparence, honnêteté et éthique guident toutes nos relations professionnelles.",
  },
  {
    icon: TrendingUp,
    title: "Excellence",
    description: "Nous visons l'excellence dans chaque projet, petit ou grand.",
  },
  {
    icon: CheckCircle2,
    title: "Engagement",
    description: "Nous nous engageons pleinement envers la réussite de nos clients.",
  },
]

const reasons = [
  {
    title: "Expertise Multidisciplinaire",
    description: "Une équipe d'experts couvrant tous les aspects de l'IT moderne.",
  },
  {
    title: "Solutions Sur-Mesure",
    description: "Chaque projet est unique et mérite une approche personnalisée.",
  },
  {
    title: "Support 24/7",
    description: "Disponibilité continue pour assurer la continuité de vos opérations.",
  },
  {
    title: "Technologies Récentes",
    description: "Utilisation des dernières technologies et meilleures pratiques.",
  },
  {
    title: "Sécurité Maximale",
    description: "La sécurité est intégrée dès la conception de chaque solution.",
  },
  {
    title: "Résultats Mesurables",
    description: "ROI prouvé et KPIs clairs pour chaque projet.",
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

export default function AboutPage() {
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
              À propos de <span className="text-[#00c4b8]">Diginov Engineering</span>
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed text-pretty">
              Depuis plus de 10 ans, nous accompagnons les entreprises tunisiennes et internationales dans leur
              transformation digitale avec expertise, passion et innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            <AnimatedSection>
              <Card className="bg-gradient-to-br from-[#00f2ea]/10 to-[#00c4b8]/5 border-[#00c4b8] p-8 h-full shadow-lg">
                <Target className="h-12 w-12 text-[#00c4b8] mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  Fournir des solutions technologiques innovantes et sécurisées qui propulsent la croissance et la
                  compétitivité de nos clients dans l'économie numérique.
                </p>
              </Card>
            </AnimatedSection>

            <AnimatedSection>
              <Card className="bg-gradient-to-br from-[#00c4b8]/10 to-[#00f2ea]/5 border-[#00c4b8] p-8 h-full shadow-lg">
                <Eye className="h-12 w-12 text-[#00c4b8] mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  Devenir le partenaire technologique de référence en Tunisie et au-delà, reconnu pour notre excellence
                  technique et notre approche centrée sur le client.
                </p>
              </Card>
            </AnimatedSection>

            <AnimatedSection>
              <Card className="bg-gradient-to-br from-[#0ea5e9]/10 to-[#00f2ea]/5 border-[#0ea5e9] p-8 h-full shadow-lg">
                <Heart className="h-12 w-12 text-[#0ea5e9] mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nos Valeurs</h3>
                <p className="text-gray-700 leading-relaxed">
                  Innovation, intégrité, excellence et engagement guident chacune de nos actions et décisions pour
                  garantir le succès de nos clients.
                </p>
              </Card>
            </AnimatedSection>
          </div>

          {/* Timeline */}
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
                Notre <span className="text-[#00c4b8]">Parcours</span>
              </h2>
              <p className="text-gray-600 text-lg">Une décennie d'innovation et de croissance</p>
            </div>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00f2ea] to-[#00c4b8]" />
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <AnimatedSection key={item.year}>
                  <motion.div whileHover={{ x: 10 }} className="relative pl-20">
                    <div className="absolute left-0 w-16 h-16 rounded-full bg-gradient-to-br from-[#00f2ea] to-[#00c4b8] flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold">{item.year}</span>
                    </div>
                    <Card className="bg-white border-gray-200 p-6 shadow-md hover:border-[#00c4b8] hover:shadow-lg transition-all">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 relative bg-gradient-to-b from-transparent via-gray-50 to-transparent">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
                Nos <span className="text-[#00c4b8]">Valeurs</span> Fondamentales
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <AnimatedSection key={value.title}>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Card className="bg-white border-gray-200 p-6 h-full shadow-md hover:border-[#00c4b8] hover:shadow-lg transition-all">
                    <value.icon className="h-10 w-10 text-[#00c4b8] mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{value.description}</p>
                  </Card>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
                Pourquoi <span className="text-[#00c4b8]">Nous Choisir</span> ?
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {reasons.map((reason, index) => (
              <AnimatedSection key={reason.title}>
                <motion.div whileHover={{ y: -5 }}>
                  <Card className="bg-white border-gray-200 p-6 h-full shadow-md hover:border-[#00c4b8] hover:shadow-lg transition-all group">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-[#00c4b8] flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#00c4b8] transition-colors">
                          {reason.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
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
