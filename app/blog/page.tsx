"use client"

import type React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, Clock, ArrowRight, User } from "lucide-react"
import Link from "next/link"

const articles = [
  {
    id: 1,
    title: "Les tendances cybersécurité en 2025",
    excerpt:
      "Découvrez les principales menaces et les meilleures pratiques pour protéger votre entreprise cette année.",
    image: "/placeholder.svg?height=400&width=600&key=a3yju",
    category: "Cybersécurité",
    author: "Karim Mansouri",
    date: "15 janvier 2025",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Migration vers le cloud : guide complet",
    excerpt: "Comment réussir votre migration cloud tout en optimisant coûts et performances.",
    image: "/placeholder.svg?height=400&width=600&key=n8olp",
    category: "Infrastructure",
    author: "Sarah Ben Amor",
    date: "10 janvier 2025",
    readTime: "8 min",
  },
  {
    id: 3,
    title: "VoIP : optimiser votre système de téléphonie",
    excerpt: "Conseils pratiques pour améliorer la qualité et la fiabilité de votre infrastructure VoIP.",
    image: "/placeholder.svg?height=400&width=600&key=b6k14",
    category: "VoIP",
    author: "Mohamed Trabelsi",
    date: "5 janvier 2025",
    readTime: "6 min",
  },
  {
    id: 4,
    title: "React 19 : les nouveautés à connaître",
    excerpt: "Tour d'horizon des nouvelles fonctionnalités et améliorations de React 19.",
    image: "/placeholder.svg?height=400&width=600&key=d2pxr",
    category: "Développement",
    author: "Youssef Khelifi",
    date: "28 décembre 2024",
    readTime: "7 min",
  },
  {
    id: 5,
    title: "ISO 27001 : certification pas à pas",
    excerpt: "Les étapes clés pour obtenir la certification ISO 27001 pour votre organisation.",
    image: "/placeholder.svg?height=400&width=600&key=f5mzx",
    category: "Cybersécurité",
    author: "Karim Mansouri",
    date: "20 décembre 2024",
    readTime: "10 min",
  },
  {
    id: 6,
    title: "Architectures microservices modernes",
    excerpt: "Concevoir et implémenter des architectures microservices scalables et résilientes.",
    image: "/placeholder.svg?height=400&width=600&key=g7avy",
    category: "Développement",
    author: "Sarah Ben Amor",
    date: "15 décembre 2024",
    readTime: "9 min",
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

export default function BlogPage() {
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
              Notre <span className="text-[#00c4b8]">Blog</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed text-pretty">
              Actualités, conseils et expertise sur les technologies et l'innovation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Link href={`/blog/${articles[0].id}`}>
              <motion.div whileHover={{ y: -5 }}>
                <Card className="bg-white border-gray-200 overflow-hidden group hover:border-[#00c4b8] hover:shadow-xl transition-all cursor-pointer">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    <div className="relative h-64 lg:h-auto overflow-hidden">
                      <img
                        src={articles[0].image || "/placeholder.svg"}
                        alt={articles[0].title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <Badge className="absolute top-4 left-4 bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white border-0">
                        À la une
                      </Badge>
                    </div>
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <Badge className="w-fit mb-4 border-[#00c4b8] text-[#00c4b8]" variant="outline">
                        {articles[0].category}
                      </Badge>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-[#00c4b8] transition-colors text-balance">
                        {articles[0].title}
                      </h2>
                      <p className="text-gray-700 leading-relaxed mb-6 text-pretty">{articles[0].excerpt}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {articles[0].author}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {articles[0].date}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {articles[0].readTime}
                        </div>
                      </div>
                      <Button className="w-fit bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white hover:shadow-lg group">
                        Lire l'article
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.slice(1).map((article, index) => (
              <AnimatedSection key={article.id}>
                <Link href={`/blog/${article.id}`}>
                  <motion.div whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
                    <Card className="bg-white border-gray-200 overflow-hidden group hover:border-[#00c4b8] hover:shadow-xl transition-all h-full flex flex-col cursor-pointer">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#00c4b8] border-[#00c4b8]">
                          {article.category}
                        </Badge>
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00c4b8] transition-colors text-balance">
                          {article.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">{article.excerpt}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {article.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {article.readTime}
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          className="w-full border-gray-300 text-gray-700 hover:border-[#00c4b8] hover:text-[#00c4b8] hover:shadow-md group bg-transparent"
                        >
                          Lire la suite
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
