// src/pages/CareersPage.jsx
import { 
  Briefcase, Users, Target, Zap, Heart, Mail,
  MapPin, Clock, Award, Lightbulb, HandshakeIcon,
  MessageSquare, ArrowRight, Building2, GraduationCap
} from 'lucide-react'
import { Link } from 'react-router-dom'

const VALUES = [
  {
    icon: Target,
    title: 'Innovation',
    desc: 'Nous construisons des solutions adaptées au marché africain'
  },
  {
    icon: Users,
    title: 'Collaboration',
    desc: 'Le travail d\'équipe et le partage sont au cœur de notre approche'
  },
  {
    icon: Zap,
    title: 'Agilité',
    desc: 'On apprend, on itère, on s\'améliore chaque jour'
  },
  {
    icon: Heart,
    title: 'Passion',
    desc: 'On aime ce qu\'on fait et ça se voit !'
  }
]

const INTERESTS = [
  {
    icon: HandshakeIcon,
    title: 'Partenariats',
    desc: 'Avec des acteurs du secteur automobile, des plateformes, des garages, des loueurs'
  },
  {
    icon: Lightbulb,
    title: 'Projets & innovations',
    desc: 'Développer des solutions, tester des idées autour de la mobilité et du numérique'
  },
  {
    icon: MessageSquare,
    title: 'Échanges d\'expérience',
    desc: 'Partager des connaissances, des retours d\'expérience ou des perspectives'
  }
]

export default function CareersPage() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-b from-[#E10600] to-[#FF4D4D] text-white px-4 pt-12 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex p-3 bg-white/20 rounded-2xl mb-4">
            <Briefcase className="w-8 h-8" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-3">Carrières</h1>
          <p className="text-white/90 text-sm max-w-md mx-auto">
            Rejoignez l'équipe qui construit la prochaine génération de marketplace automobile en Afrique.
          </p>
        </div>
      </div>

      {/* Notre culture */}
      <div className="px-4 -mt-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#E10600]" />
            Notre culture
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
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

      {/* Introduction */}
      <div className="px-4 py-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h2 className="font-bold text-gray-900 mb-3">Opportunités & collaborations</h2>
          
          <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
            <p>
              <strong>Ask_Cars</strong> est un projet en pleine construction, porté par{' '}
              <strong>Ask_Secure</strong>, avec l'ambition de créer une plateforme moderne 
              dédiée au marché automobile en Afrique.
            </p>
            
            <p>
              Notre équipe évolue dans un environnement d'apprentissage et d'innovation,
              où les compétences techniques, créatives et entrepreneuriales se rencontrent.
              Le projet avance progressivement grâce à la collaboration et à l'implication
              de personnes passionnées par le développement de solutions utiles.
            </p>
            
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-amber-700">
              <p className="text-sm font-medium">
                Pour le moment, nous ne menons pas de campagnes de recrutement ouvertes.
              </p>
              <p className="text-xs mt-1">
                L'équipe se construit principalement à partir de notre réseau proche et des 
                collaborations naturelles qui émergent autour du projet.
              </p>
            </div>
            
            <p className="font-medium text-gray-900">
              Cependant, Ask_Cars reste ouvert aux opportunités et aux collaborations.
            </p>
          </div>
        </div>
      </div>

      {/* Ce qui nous intéresse */}
      <div className="px-4 py-2">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-[#E10600]" />
          Nous sommes particulièrement intéressés par :
        </h2>

        <div className="space-y-3">
          {INTERESTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-xl p-4 border border-gray-100 flex items-start gap-3">
              <div className="w-10 h-10 bg-[#E10600]/10 rounded-lg flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#E10600]" />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-900 mb-1">{title}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pourquoi nous rejoindre (même sans offre) */}
      <div className="px-4 py-6">
        <div className="bg-gradient-to-r from-[#E10600]/5 to-[#FF4D4D]/5 rounded-xl p-6">
          <h3 className="font-bold text-gray-900 mb-3">Pourquoi collaborer avec nous ?</h3>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <Award className="w-3 h-3 text-green-600" />
              </div>
              <p className="text-xs text-gray-600">
                <span className="font-medium">Impact concret :</span> Contribuer à un projet 
                qui change vraiment la vie des utilisateurs africains.
              </p>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <GraduationCap className="w-3 h-3 text-blue-600" />
              </div>
              <p className="text-xs text-gray-600">
                <span className="font-medium">Apprentissage continu :</span> On apprend ensemble, 
                on expérimente de nouvelles technologies et approches.
              </p>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <Building2 className="w-3 h-3 text-purple-600" />
              </div>
              <p className="text-xs text-gray-600">
                <span className="font-medium">Écosystème dynamique :</span> Évoluer dans un 
                environnement stimulant et créatif.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="px-4 py-4">
        <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
          <Mail className="w-12 h-12 text-[#E10600] mx-auto mb-3" />
          <h3 className="font-bold text-gray-900 mb-2">Vous avez une idée, un projet ?</h3>
          <p className="text-sm text-gray-600 mb-4">
            Pour toute proposition de partenariat, collaboration ou opportunité professionnelle :
          </p>
          <a
            href="mailto:jobs@asksecure.com"
            className="inline-flex items-center gap-2 bg-[#E10600] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#C00500] transition-colors"
          >
            <Mail className="w-4 h-4" />
            jobs@asksecure.com
            <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-xs text-gray-400 mt-3">
            Nous étudions toutes les propositions avec attention
          </p>
        </div>
      </div>

      {/* Footer note */}
      <div className="px-4 text-center">
        <p className="text-xs text-gray-400">
          Ask_Cars se développe étape par étape. © {currentYear} Ask_Secure
        </p>
      </div>
    </div>
  )
}