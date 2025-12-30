"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, Phone, MapPin, Facebook, Linkedin, Twitter, Send } from "lucide-react"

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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Merci pour votre message ! Nous vous contacterons bientôt.")
    setFormData({ name: "", email: "", phone: "", service: "", message: "" })
  }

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
              Contactez-<span className="text-[#00c4b8]">nous</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed text-pretty">
              Une question ? Un projet ? Notre équipe est à votre écoute pour vous accompagner
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <AnimatedSection>
                <Card className="bg-gradient-to-br from-[#00f2ea]/10 to-[#00c4b8]/5 border-[#00c4b8] p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Informations de contact</h3>

                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00f2ea] to-[#00c4b8] flex items-center justify-center flex-shrink-0">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Email</p>
                        <a
                          href="mailto:contact@diginov.tn"
                          className="text-gray-900 hover:text-[#00c4b8] transition-colors font-semibold"
                        >
                          contact@diginov.tn
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00c4b8] to-[#00f2ea] flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Téléphone</p>
                        <a
                          href="tel:+21612345678"
                          className="text-gray-900 hover:text-[#00c4b8] transition-colors font-semibold"
                        >
                          +216 12 345 678
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0ea5e9] to-[#00f2ea] flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Adresse</p>
                        <p className="text-gray-900 font-semibold">
                          Avenue Habib Bourguiba
                          <br />
                          Tunis 1000, Tunisie
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <p className="text-gray-600 text-sm mb-4">Suivez-nous</p>
                    <div className="flex items-center gap-3">
                      <a
                        href="#"
                        className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#00c4b8] hover:border-[#00c4b8] hover:shadow-md transition-all"
                        aria-label="Facebook"
                      >
                        <Facebook className="h-5 w-5" />
                      </a>
                      <a
                        href="#"
                        className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#00c4b8] hover:border-[#00c4b8] hover:shadow-md transition-all"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                      <a
                        href="#"
                        className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#00c4b8] hover:border-[#00c4b8] hover:shadow-md transition-all"
                        aria-label="Twitter"
                      >
                        <Twitter className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </Card>
              </AnimatedSection>

              <AnimatedSection>
                <Card className="bg-white border-gray-200 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Horaires d'ouverture</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lundi - Vendredi</span>
                      <span className="text-gray-900 font-semibold">8h - 18h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Samedi</span>
                      <span className="text-gray-900 font-semibold">9h - 13h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Dimanche</span>
                      <span className="text-gray-900 font-semibold">Fermé</span>
                    </div>
                  </div>
                </Card>
              </AnimatedSection>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <Card className="bg-white border-gray-200 p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-700">
                          Nom complet *
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="bg-white border-gray-300 text-gray-900 focus:border-[#00c4b8] focus:ring-[#00c4b8]"
                          placeholder="Votre nom"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-700">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="bg-white border-gray-300 text-gray-900 focus:border-[#00c4b8] focus:ring-[#00c4b8]"
                          placeholder="votre@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-gray-700">
                          Téléphone
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="bg-white border-gray-300 text-gray-900 focus:border-[#00c4b8] focus:ring-[#00c4b8]"
                          placeholder="+216 XX XXX XXX"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service" className="text-gray-700">
                          Service concerné *
                        </Label>
                        <Select
                          value={formData.service}
                          onValueChange={(value) => setFormData({ ...formData, service: value })}
                        >
                          <SelectTrigger className="bg-white border-gray-300 text-gray-900 focus:border-[#00c4b8] focus:ring-[#00c4b8]">
                            <SelectValue placeholder="Sélectionnez un service" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="development">Développement</SelectItem>
                            <SelectItem value="cybersecurity">Cybersécurité</SelectItem>
                            <SelectItem value="infrastructure">Infrastructure</SelectItem>
                            <SelectItem value="voip">VoIP</SelectItem>
                            <SelectItem value="other">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-gray-700">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={6}
                        className="bg-white border-gray-300 text-gray-900 focus:border-[#00c4b8] focus:ring-[#00c4b8] resize-none"
                        placeholder="Décrivez votre projet ou votre demande..."
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-[#00f2ea] to-[#00c4b8] text-white hover:shadow-xl font-semibold text-lg group"
                    >
                      <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      Envoyer le message
                    </Button>
                  </form>
                </Card>
              </AnimatedSection>

              {/* Map */}
              <AnimatedSection>
                <Card className="bg-white border-gray-200 overflow-hidden mt-8">
                  <div className="h-64 md:h-80 relative">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102994.13095754!2d10.112265!3d36.806495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd337f5e7ef543%3A0xd671924e714a0275!2sTunis%2C%20Tunisia!5e0!3m2!1sen!2sus!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="grayscale hover:grayscale-0 transition-all"
                    />
                  </div>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
