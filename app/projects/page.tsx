"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Code2, Shield, Network, Phone, Calendar } from "lucide-react"

type ProjectCategory = "all" | "development" | "cybersecurity" | "network" | "voip"

const projects = [
  {
    id: 1,
    title: "Plateforme E-commerce Premium",
    category: "development" as ProjectCategory,
    image: "/modern-ecommerce-platform.jpg",
    description: "Solution complète de commerce électronique avec système de paiement sécurisé intégré.",
    fullDescription:
      "Développement d'une plateforme e-commerce complète pour une grande enseigne de mode tunisienne. Intégration de plusieurs passerelles de paiement, système de gestion des stocks en temps réel, tableau de bord analytique avancé et application mobile companion.",
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
    year: "2024",
    client: "Fashion Store TN",
  },
  {
    id: 2,
    title: "Audit Sécurité Bancaire",
    category: "cybersecurity" as ProjectCategory,
    image: "/cybersecurity-audit-banking.jpg",
    description: "Pentest complet et recommandations de sécurité pour une institution financière majeure.",
    fullDescription:
      "Audit de sécurité exhaustif pour une banque tunisienne incluant tests d'intrusion externes et internes, analyse de code source, tests d'ingénierie sociale et recommandations détaillées. Formation du personnel IT aux meilleures pratiques de sécurité.",
    technologies: ["Pentest", "Metasploit", "Burp Suite", "OWASP", "ISO 27001"],
    year: "2024",
    client: "BIAT",
  },
  {
    id: 3,
    title: "Infrastructure Cloud Hybride",
    category: "network" as ProjectCategory,
    image: "/cloud-infrastructure-network.jpg",
    description: "Migration vers infrastructure cloud avec haute disponibilité et redondance.",
    fullDescription:
      "Conception et mise en place d'une infrastructure cloud hybride pour un groupe industriel. Architecture haute disponibilité avec réplication multi-sites, mise en place de VPN site-to-site, migration progressive des services critiques sans interruption.",
    technologies: ["AWS", "Azure", "Cisco", "VMware", "Kubernetes", "Terraform"],
    year: "2023",
    client: "Groupe Industriel",
  },
  {
    id: 4,
    title: "Call Center Asterisk 100+ agents",
    category: "voip" as ProjectCategory,
    image: "/call-center-voip-system.jpg",
    description: "Déploiement d'une solution call center avec routage intelligent et analytique.",
    fullDescription:
      "Mise en place d'un call center moderne basé sur Asterisk/FreePBX pour un leader des télécommunications. Système de routage intelligent, enregistrement des appels, tableaux de bord en temps réel, intégration CRM Salesforce.",
    technologies: ["Asterisk", "FreePBX", "Linux", "MySQL", "WebRTC", "Salesforce API"],
    year: "2024",
    client: "Ooredoo",
  },
  {
    id: 5,
    title: "Application Mobile Banking",
    category: "development" as ProjectCategory,
    image: "/placeholder.svg?height=400&width=600&key=xpxiq",
    description: "Application bancaire mobile avec biométrie et paiement sans contact.",
    fullDescription:
      "Développement d'une application mobile bancaire complète pour iOS et Android. Authentification biométrique, virements instantanés, paiement sans contact NFC, gestion de cartes virtuelles et notifications push en temps réel.",
    technologies: ["React Native", "TypeScript", "Node.js", "MongoDB", "Firebase"],
    year: "2023",
    client: "Attijari Bank",
  },
  {
    id: 6,
    title: "Audit Sécurité ISO 27001",
    category: "cybersecurity" as ProjectCategory,
    image: "/placeholder.svg?height=400&width=600&key=y4d2p",
    description: "Accompagnement certification ISO 27001 pour entreprise technologique.",
    fullDescription:
      "Accompagnement complet d'une startup tech vers la certification ISO 27001. Gap analysis initial, mise en place des processus SMSI, formation des équipes, audits internes et préparation à l'audit de certification.",
    technologies: ["ISO 27001", "ISMS", "Risk Assessment", "Audit", "Compliance"],
    year: "2024",
    client: "TechStart SaaS",
  },
  {
    id: 7,
    title: "Réseau Campus Universitaire",
    category: "network" as ProjectCategory,
    image: "/placeholder.svg?height=400&width=600&key=ozqbg",
    description: "Déploiement réseau Wi-Fi 6 pour campus de 5000 étudiants.",
    fullDescription:
      "Conception et déploiement d'une infrastructure réseau complète pour un campus universitaire. Wi-Fi 6 avec roaming transparent, contrôle d'accès par portail captif, VLAN par département, monitoring centralisé et gestion des bandes passantes.",
    technologies: ["Cisco Catalyst", "Wi-Fi 6", "Aruba", "RADIUS", "pfSense"],
    year: "2023",
    client: "Université de Tunis",
  },
  {
    id: 8,
    title: "Solution VoIP Multi-sites",
    category: "voip" as ProjectCategory,
    image: "/placeholder.svg?height=400&width=600&key=9j5xe",
    description: "Téléphonie IP unifiée pour groupe avec 10 sites répartis.",
    fullDescription:
      "Implémentation d'une solution de téléphonie IP centralisée pour un groupe avec présence nationale. Serveur Asterisk centralisé, softphones mobiles pour commerciaux, conférences audio/vidéo HD, intégration avec Microsoft Teams.",
    technologies: ["Asterisk", "SIP", "WebRTC", "Jitsi", "Teams Integration"],
    year: "2024",
    client: "Groupe Commercial",
  },
  {
    id: 9,
    title: "ERP Sur-Mesure Industrie",
    category: "development" as ProjectCategory,
    image: "/placeholder.svg?height=400&width=600&key=ncsnk",
    description: "Système ERP personnalisé pour gestion industrielle complète.",
    fullDescription:
      "Développement d'un ERP complet adapté aux besoins spécifiques d'une usine de fabrication. Gestion de production, stocks, achats, ventes, RH et comptabilité. Interface moderne et tableaux de bord temps réel.",
    technologies: ["Python", "Django", "PostgreSQL", "Redis", "Docker", "React"],
    year: "2023",
    client: "Industrie Manufacturière",
  },
  {
    id: 10,
    title: "Pentest Application Web",
    category: "cybersecurity" as ProjectCategory,
    image: "/placeholder.svg?height=400&width=600&key=bsnza",
    description: "Tests de sécurité approfondis pour plateforme gouvernementale.",
    fullDescription:
      "Tests d'intrusion exhaustifs sur une plateforme e-gouvernement. Identification de vulnérabilités OWASP Top 10, tests d'injection SQL, XSS, CSRF, analyse des API et recommandations de remediation avec priorisation.",
    technologies: ["OWASP", "Burp Suite", "SQL Injection", "XSS", "Security Audit"],
    year: "2024",
    client: "Administration Publique",
  },
  {
    id: 11,
    title: "Infrastructure Data Center",
    category: "network" as ProjectCategory,
    image: "/placeholder.svg?height=400&width=600&key=m7ndk",
    description: "Conception et mise en place de data center redondant.",
    fullDescription:
      "Architecture complète d'un data center privé avec redondance N+1. Design réseau spine-leaf, virtualisation VMware, stockage SAN, système de monitoring et alerting, plan de disaster recovery et formation des équipes.",
    technologies: ["VMware", "Cisco Nexus", "SAN Storage", "Zabbix", "Backup"],
    year: "2023",
    client: "Entreprise Télécom",
  },
  {
    id: 12,
    title: "Système Téléphonie Hôtelier",
    category: "voip" as ProjectCategory,
    image: "/placeholder.svg?height=400&width=600&key=y92n3",
    description: "Solution VoIP complète pour chaîne hôtelière 5 étoiles.",
    fullDescription:
      "Déploiement d'un système de téléphonie IP pour une chaîne d'hôtels de luxe. Standard automatique multilingue, intégration PMS, réveil automatique, facturation des appels, téléphones IP dans chambres et softphones pour le personnel.",
    technologies: ["FreePBX", "SIP Trunking", "PMS Integration", "IVR", "CDR"],
    year: "2024",
    client: "Chaîne Hôtelière",
  },
]

const categories = [
  { id: "all" as ProjectCategory, label: "Tous", icon: null },
  { id: "development" as ProjectCategory, label: "Développement", icon: Code2 },
  { id: "cybersecurity" as ProjectCategory, label: "Cybersécurité", icon: Shield },
  { id: "network" as ProjectCategory, label: "Réseaux", icon: Network },
  { id: "voip" as ProjectCategory, label: "VoIP", icon: Phone },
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

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("all")
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  const filteredProjects =
    selectedCategory === "all" ? projects : projects.filter((p) => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Nos <span className="text-[#00c4b8]">Projets</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed text-pretty">
              Découvrez nos réalisations et l'expertise que nous mettons au service de nos clients
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 sticky top-20 z-40 bg-white/95 backdrop-blur-lg border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white shadow-lg"
                    : "border-gray-300 text-gray-700 hover:border-[#00c4b8] hover:text-[#00c4b8]"
                }`}
              >
                {category.icon && <category.icon className="mr-2 h-4 w-4" />}
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project, index) => (
                <AnimatedSection key={project.id}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer"
                  >
                    <Card className="bg-white border-gray-200 overflow-hidden group hover:border-[#00c4b8] hover:shadow-xl transition-all h-full">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
                        <Badge className="absolute top-4 left-4 bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white border-0 font-semibold">
                          {categories.find((c) => c.id === project.category)?.label}
                        </Badge>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button className="bg-white/90 backdrop-blur-md border border-gray-200 text-gray-900 hover:bg-white">
                            Voir le projet
                          </Button>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#00c4b8] transition-colors text-balance">
                          {project.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{project.description}</p>
                      </div>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="bg-white border-[#00c4b8] max-w-4xl max-h-[90vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {selectedProject && (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-64 md:h-96 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-lg">
                  <img
                    src={selectedProject.image || "/placeholder.svg"}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
                </div>

                <DialogHeader>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <DialogTitle className="text-3xl font-bold text-gray-900 mb-2">
                        {selectedProject.title}
                      </DialogTitle>
                      <Badge className="bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white border-0">
                        {categories.find((c) => c.id === selectedProject.category)?.label}
                      </Badge>
                    </div>
                  </div>
                  <DialogDescription className="text-gray-700 text-base leading-relaxed">
                    {selectedProject.fullDescription}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="text-gray-900 font-semibold mb-3 flex items-center gap-2">
                      <Code2 className="h-5 w-5 text-[#00c4b8]" />
                      Technologies utilisées
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-[#00c4b8] text-[#00c4b8] hover:bg-[#00c4b8]/10"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-gray-900 font-semibold mb-2 flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-[#00c4b8]" />
                        Année
                      </h4>
                      <p className="text-gray-700">{selectedProject.year}</p>
                    </div>
                    <div>
                      <h4 className="text-gray-900 font-semibold mb-2">Client</h4>
                      <p className="text-gray-700">{selectedProject.client}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
