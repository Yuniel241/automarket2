// src/pages/AboutPage.jsx
import { Users, Target, Smartphone, Shield, Award, Globe, ChevronRight } from 'lucide-react'
import askSecure from '../assets/ask_secure.mp4'
import askCarsLogo from '../assets/ask_cars_logo_rmbg.png'
import { useNavigate } from 'react-router-dom'

const VALUES = [
  {
    icon: Shield,
    title: 'Transparence',
    desc: 'Des annonces claires et des vendeurs vérifiés pour acheter en confiance'
  },
  {
    icon: Target,
    title: 'Simplicité',
    desc: 'Une interface pensée pour trouver rapidement la voiture idéale'
  },
  {
    icon: Users,
    title: 'Communauté',
    desc: 'Mettre en relation acheteurs et vendeurs partout en Afrique'
  },
  {
    icon: Smartphone,
    title: 'Mobile-first',
    desc: 'Conçu pour les utilisateurs des réseaux sociaux et du mobile'
  }
]

const TEAM = [
  {
    name: 'Ibrahim Diallo',
    role: 'Fondateur & CEO',
    bio: 'Passionné d\'automobile et entrepreneur tech, il veut révolutionner le marché auto en Afrique.'
  },
  {
    name: 'Aminata Fall',
    role: 'Lead Developer',
    bio: 'Experte en développement web, elle construit des solutions adaptées aux besoins africains.'
  },
  {
    name: 'Mamadou Sow',
    role: 'UX Designer',
    bio: 'Il conçoit des interfaces simples et intuitives pour tous les utilisateurs.'
  }
]

export default function AboutPage() {
  const navigate = useNavigate()

  return (
    <div className="pb-24">
      {/* Hero section avec vidéo et logo */}
      <div className="relative bg-gradient-to-b from-[#E10600] to-[#FF4D4D] text-white px-4 pt-8 pb-12">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-2">À propos d'Ask_Cars</h1>
          <p className="text-white/90 text-sm mb-6">
            La plateforme qui connecte acheteurs et vendeurs de véhicules en Afrique
          </p>

          {/* Vidéo + Logo en colonne sur mobile, ligne sur desktop */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 rounded-xl overflow-hidden shadow-lg bg-black/20 aspect-video">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={askSecure} type="video/mp4" />
              </video>
            </div>
            <div className="flex-1 rounded-xl overflow-hidden shadow-lg bg-white/10 backdrop-blur-sm flex items-center justify-center p-4 min-h-[120px] md:min-h-[200px]">
              <img
                src={askCarsLogo}
                alt="Ask_Cars"
                className="w-full max-w-[180px] md:max-w-[220px] h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Notre mission */}
      <div className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Target className="w-5 h-5 text-[#E10600]" />
            Notre mission
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            <strong>Ask_Cars</strong> est né d'un constat simple : des milliers de véhicules sont 
            vendus chaque jour sur les réseaux sociaux (WhatsApp, Instagram, Facebook) mais les 
            informations sont dispersées et difficiles à comparer.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Notre mission est de <strong>centraliser et structurer ces annonces</strong> pour offrir 
            une expérience simple et transparente aux acheteurs et vendeurs africains.
          </p>
        </div>
      </div>

      {/* Nos valeurs */}
      <div className="bg-gray-50 px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Nos valeurs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-3 text-center">
                <div className="inline-flex p-2 bg-[#E10600]/10 rounded-full mb-2">
                  <Icon className="w-4 h-4 text-[#E10600]" />
                </div>
                <p className="font-semibold text-xs mb-1">{title}</p>
                <p className="text-[10px] text-gray-500 leading-tight">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pourquoi Ask_Cars */}
      <div className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Pourquoi nous choisir ?</h2>
          
          <div className="space-y-3">
            <div className="bg-white border border-gray-100 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm mb-1">Adapté au marché africain</p>
                  <p className="text-xs text-gray-500">
                    Intégration WhatsApp, indicatifs téléphoniques locaux, villes et pays africains
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm mb-1">Vendeurs vérifiés</p>
                  <p className="text-xs text-gray-500">
                    Nous vérifions l'identité des vendeurs pour des transactions plus sûres
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm mb-1">100% gratuit</p>
                  <p className="text-xs text-gray-500">
                    Publier une annonce est totalement gratuit. On ne prend pas de commission.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ask_Secure */}
      <div className="bg-gradient-to-r from-[#E10600]/5 to-[#FF4D4D]/5 px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-5 h-5 text-[#E10600]" />
            <h2 className="text-lg font-bold text-gray-900">Ask_Secure</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            Derrière Ask_Cars se trouve <strong>Ask_Secure</strong>, une équipe de développeurs, 
            designers et entrepreneurs basés en Afrique, passionnés par la création de solutions 
            numériques innovantes.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Notre objectif : construire des outils simples et efficaces qui répondent aux vrais 
            besoins des utilisateurs africains.
          </p>
        </div>
      </div>



      {/* CTA vers les annonces */}
      <div className="px-4 py-4">
        <button
          onClick={() => navigate('/listings')}
          className="w-full bg-[#E10600] text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2"
        >
          Voir les annonces
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}