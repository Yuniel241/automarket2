// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom'
import { 
  Facebook, Twitter, Instagram, Mail, Phone, MapPin, 
  ChevronRight, Send, Shield, Truck, Clock, Award, CreditCard, Wallet, Smartphone
} from 'lucide-react'
import logo from '../../assets/ask_cars_logo_rmbg.png'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-[#E10600] to-[#FF4D4D] rounded-2xl p-8 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Restez informé des meilleures offres
              </h3>
              <p className="text-white/90">
                Recevez les dernières annonces et conseils auto directement dans votre boîte mail.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-5 py-3 rounded-xl border-0 focus:ring-2 focus:ring-white text-gray-900 placeholder-gray-500"
              />
              <button
                type="submit"
                className="bg-white text-[#E10600] px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition-all flex items-center justify-center gap-2 group"
              >
                <span>S'abonner</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Ask_Cars" className="h-12 w-auto" />
              <span className="font-display font-bold text-2xl text-white">
                Ask<span className="text-[#E10600]">_</span>Cars
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              La plateforme professionnelle dédiée à la vente et la location de véhicules en Afrique. 
              Simplifiez vos transactions automobiles en toute confiance.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#E10600]" />
                <span>Libreville, Gabon</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#E10600]" />
                <span>+241 78 123 45 67 | +241 07 89 01 23</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#E10600]" />
                <span>contact@askcars.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#E10600] rounded-full"></span>
              Liens rapides
            </h3>
            <ul className="space-y-2 text-sm">
              <FooterLink to="/about" label="À propos de nous" />
              <FooterLink to="/listings" label="Annonces" />
              {/* <FooterLink to="/how-it-works" label="Comment ça marche" /> */}
              <FooterLink to="/blog" label="Blog & conseils" />
              <FooterLink to="/careers" label="Carrières" icon />
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#E10600] rounded-full"></span>
              Support
            </h3>
            <ul className="space-y-2 text-sm">
              <FooterLink to="/help" label="Centre d'aide" />
              <FooterLink to="/contact" label="Contactez-nous" />
              {/* <FooterLink to="/faq" label="FAQ" /> */}
              <FooterLink to="/terms" label="Conditions d'utilisation" />
              {/* <FooterLink to="/privacy" label="Politique de confidentialité" /> */}
            </ul>
          </div>

          {/* Trust Badges */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#E10600] rounded-full"></span>
              Pourquoi nous choisir
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#E10600]/20 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#E10600]" />
                </div>
                <span className="text-sm">Support 24/7</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#E10600]/20 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-[#E10600]" />
                </div>
                <span className="text-sm">Véhicules vérifiés</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 hover:bg-[#E10600] rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 hover:bg-[#E10600] rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 hover:bg-[#E10600] rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="mailto:contact@askcars.com" 
                className="w-10 h-10 bg-gray-800 hover:bg-[#E10600] rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* Copyright */}
            <p className="text-sm text-gray-400">
              © {currentYear} Ask_Cars. Tous droits réservés. 
              <span className="hidden md:inline mx-2">•</span>
              <br className="md:hidden" />
              Développé par <span className="text-[#E10600] font-medium">Ask_Secure</span>
            </p>


          </div>
        </div>
      </div>
    </footer>
  )
}

// Composant pour les liens du footer
const FooterLink = ({ to, label, icon }) => (
  <li>
    <Link
      to={to}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      className="flex items-center gap-1 hover:text-white transition-colors group"
    >
      {icon && <ChevronRight className="w-3 h-3 text-[#E10600] opacity-0 group-hover:opacity-100 transition-opacity" />}
      <span className={icon ? 'group-hover:translate-x-1 transition-transform' : ''}>
        {label}
      </span>
    </Link>
  </li>
)