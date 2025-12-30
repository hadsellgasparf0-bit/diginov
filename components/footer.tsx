import Link from "next/link"
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"

const navigation = {
  main: [
    { name: "Accueil", href: "/" },
    { name: "À propos", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projets", href: "/projects" },
    { name: "Partenaires", href: "/partners" },
    { name: "Équipe", href: "/team" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00f2ea] to-[#00c4b8] rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-lg font-bold text-gray-900">
                Diginov <span className="text-[#00c4b8]">Engineering</span>
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">Innover. Sécuriser. Connecter.</p>
            <p className="text-gray-600 text-sm">
              Solutions innovantes en développement, cybersécurité et infrastructure réseaux.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              {navigation.main.slice(0, 4).map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-600 hover:text-[#00c4b8] transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Plus</h3>
            <ul className="space-y-2">
              {navigation.main.slice(4).map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-600 hover:text-[#00c4b8] transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-600 text-sm">
                <Mail className="h-5 w-5 text-[#00c4b8] mt-0.5 flex-shrink-0" />
                <a href="mailto:contact@diginov.tn" className="hover:text-[#00c4b8] transition-colors">
                  contact@diginov.tn
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-600 text-sm">
                <Phone className="h-5 w-5 text-[#00c4b8] mt-0.5 flex-shrink-0" />
                <a href="tel:+21612345678" className="hover:text-[#00c4b8] transition-colors">
                  +216 12 345 678
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-600 text-sm">
                <MapPin className="h-5 w-5 text-[#00c4b8] mt-0.5 flex-shrink-0" />
                <span>Tunis, Tunisie</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm text-center md:text-left">
            © 2025 Diginov Engineering – Tous droits réservés
          </p>
          <div className="flex items-center gap-4">
            {navigation.social.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-600 hover:text-[#00c4b8] hover:border-[#00c4b8] hover:shadow-md transition-all"
                aria-label={item.name}
              >
                <item.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
