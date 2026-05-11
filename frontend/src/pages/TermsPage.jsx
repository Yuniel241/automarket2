// src/pages/TermsPage.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, FileText, Scale, Users, AlertCircle,
  CheckCircle, ChevronRight, BookOpen, Globe,
  Clock, Mail
} from 'lucide-react'

const SECTIONS = [
  {
    id: 'acceptance',
    title: 'Acceptation des conditions',
    icon: CheckCircle,
    content: [
      'En accédant ou en utilisant la plateforme Ask_Cars, vous acceptez sans réserve les présentes conditions d\'utilisation.',
      'Si vous n\'acceptez pas ces conditions, veuillez ne pas utiliser la plateforme.',
    ]
  },
  {
    id: 'platform',
    title: 'Rôle de la plateforme',
    icon: Globe,
    content: [
      'Ask_Cars est une plateforme de mise en relation entre acheteurs, vendeurs et loueurs de véhicules.',
      'Nous ne participons pas aux transactions et ne sommes pas responsables des accords conclus entre utilisateurs.',
      'Les utilisateurs sont seuls responsables de leurs annonces et de leurs interactions.',
    ]
  },
  {
    id: 'obligations',
    title: 'Obligations des utilisateurs',
    icon: Users,
    content: [
      'Fournir des informations exactes et véridiques dans les annonces.',
      'Respecter les lois et réglementations applicables dans votre pays.',
      'Ne pas publier de contenu frauduleux, trompeur ou illégal.',
      'Communiquer de manière respectueuse avec les autres utilisateurs.',
    ]
  },
  {
    id: 'content',
    title: 'Contenu publié',
    icon: FileText,
    content: [
      'Vous conservez tous vos droits sur le contenu que vous publiez.',
      'En publiant, vous nous accordez une licence pour afficher ce contenu sur la plateforme.',
      'Nous pouvons supprimer tout contenu jugé inapproprié sans préavis.',
    ]
  },
  {
    id: 'liability',
    title: 'Limitation de responsabilité',
    icon: Scale,
    content: [
      'Ask_Cars ne peut être tenu responsable des litiges entre utilisateurs.',
      'Nous ne garantissons pas l\'exactitude des informations publiées.',
      'L\'utilisation de la plateforme se fait à vos propres risques.',
    ]
  },
  {
    id: 'modifications',
    title: 'Modifications',
    icon: Clock,
    content: [
      'Nous nous réservons le droit de modifier ces conditions à tout moment.',
      'Les modifications prennent effet dès leur publication sur cette page.',
      'Il est de votre responsabilité de consulter régulièrement cette page.',
    ]
  }
]

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState(null)
  const currentYear = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#E10600] to-[#FF4D4D] text-white px-4 pt-8 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex p-3 bg-white/20 rounded-2xl mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Conditions d'utilisation</h1>
          <p className="text-white/90 text-sm">
            Dernière mise à jour : Mars 2024
          </p>
        </div>
      </div>

      {/* Navigation rapide */}
      <div className="px-4 -mt-6">
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#E10600]" />
            Sommaire
          </h2>
          <div className="space-y-2">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
                className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <section.icon className="w-4 h-4 text-[#E10600]" />
                  <span className="text-sm font-medium">{section.title}</span>
                </div>
                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${
                  activeSection === section.id ? 'rotate-90' : ''
                }`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu détaillé */}
      <div className="px-4 max-w-4xl mx-auto">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          {/* Introduction */}
          <div className="mb-6 pb-6 border-b border-gray-100">
            <p className="text-sm text-gray-600 leading-relaxed">
              Bienvenue sur <strong>Ask_Cars</strong>, la plateforme de mise en relation pour l'achat, 
              la vente et la location de véhicules en Afrique. Les présentes conditions d'utilisation 
              régissent votre accès et votre utilisation de la plateforme.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {SECTIONS.map((section) => (
              <div key={section.id} className="border-b border-gray-100 pb-6 last:border-0">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#E10600]/10 rounded-full flex items-center justify-center shrink-0">
                    <section.icon className="w-4 h-4 text-[#E10600]" />
                  </div>
                  <h2 className="font-semibold text-gray-900">{section.title}</h2>
                </div>
                
                <div className="ml-11 space-y-2">
                  {section.content.map((paragraph, idx) => (
                    <p key={idx} className="text-sm text-gray-600 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Informations supplémentaires */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#E10600]" />
                Information importante
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Cette version des conditions d'utilisation est une présentation simplifiée. 
                Pour toute question concernant vos droits ou obligations, n'hésitez pas à nous contacter.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-[#E10600] text-sm font-medium"
              >
                <Mail className="w-4 h-4" />
                Nous contacter
              </Link>
            </div>
          </div>
        </div>

        {/* Badge de confiance */}
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-gray-400">
            <Shield className="w-3 h-3" />
            <span>Plateforme sécurisée • © {currentYear} Ask_Cars</span>
          </div>
        </div>
      </div>
    </div>
  )
}