// src/pages/HelpPage.jsx
import { useState } from 'react'
import { 
  HelpCircle, Search, ChevronDown, ChevronUp, 
  MessageCircle, FileText, Video, Phone, Mail,
  Car, User, Shield, CreditCard, AlertCircle
} from 'lucide-react'
import { Link } from 'react-router-dom'

const FAQ_CATEGORIES = [
  {
    icon: Car,
    title: "Achat / Vente",
    questions: [
      {
        q: "Comment acheter un véhicule sur Ask_Cars ?",
        a: "Parcourez les annonces, utilisez les filtres pour affiner votre recherche, puis contactez directement le vendeur via WhatsApp, téléphone ou message privé pour organiser une visite."
      },
      {
        q: "Comment vendre ma voiture ?",
        a: "Créez un compte, cliquez sur 'Publier une annonce', remplissez les informations du véhicule, ajoutez des photos et validez. C'est gratuit et rapide !"
      },
      {
        q: "Les vendeurs sont-ils vérifiés ?",
        a: "Nous vérifions l'identité des vendeurs via leur numéro de téléphone et email. Les profils vérifiés ont un badge vert."
      }
    ]
  },
  {
    icon: MessageCircle,
    title: "Contact & Messages",
    questions: [
      {
        q: "Comment contacter un vendeur ?",
        a: "Sur chaque annonce, vous trouverez des boutons de contact : WhatsApp, téléphone, Messenger et message privé. Choisissez votre moyen préféré !"
      },
      {
        q: "Comment fonctionne la messagerie interne ?",
        a: "Connectez-vous, allez dans l'annonce qui vous intéresse et cliquez sur 'Message privé'. Vous pourrez échanger directement avec le vendeur."
      }
    ]
  },
  {
    icon: User,
    title: "Compte & Profil",
    questions: [
      {
        q: "Comment modifier mon profil ?",
        a: "Connectez-vous, allez dans votre tableau de bord et cliquez sur 'Modifier mon profil'. Vous pourrez changer votre photo, coordonnées et localisation."
      },
      {
        q: "J'ai oublié mon mot de passe",
        a: "Sur la page de connexion, cliquez sur 'Mot de passe oublié' et suivez les instructions pour le réinitialiser."
      }
    ]
  },
  {
    icon: Shield,
    title: "Sécurité",
    questions: [
      {
        q: "Comment éviter les arnaques ?",
        a: "Ne versez jamais d'argent avant d'avoir vu le véhicule. Rencontrez le vendeur dans un lieu public. Privilégiez les vendeurs vérifiés."
      },
      {
        q: "Que faire en cas de problème avec un vendeur ?",
        a: "Contactez-nous directement via la page Contact avec tous les détails. Nous prendrons les mesures nécessaires."
      }
    ]
  }
]

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [openCategories, setOpenCategories] = useState({})
  const [openQuestions, setOpenQuestions] = useState({})

  const toggleCategory = (categoryIndex) => {
    setOpenCategories(prev => ({
      ...prev,
      [categoryIndex]: !prev[categoryIndex]
    }))
  }

  const toggleQuestion = (questionId) => {
    setOpenQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }))
  }

  const filteredFAQs = FAQ_CATEGORIES.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0)

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header avec recherche */}
      <div className="bg-gradient-to-b from-[#E10600] to-[#FF4D4D] text-white px-4 pt-8 pb-12">
        <h1 className="text-2xl font-bold mb-2">Centre d'aide</h1>
        <p className="text-white/90 text-sm mb-4">
          Trouvez rapidement des réponses à vos questions
        </p>

        {/* Barre de recherche */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="search"
            placeholder="Rechercher une question..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-3 bg-white rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>
      </div>

      {/* Catégories rapides */}
      <div className="px-4 -mt-6">
        <div className="bg-white rounded-xl shadow-lg p-4 grid grid-cols-2 gap-3">
          {[
            { icon: Car, label: "Achat/Vente", color: "bg-blue-500" },
            { icon: MessageCircle, label: "Contact", color: "bg-green-500" },
            { icon: User, label: "Compte", color: "bg-purple-500" },
            { icon: Shield, label: "Sécurité", color: "bg-orange-500" }
          ].map(({ icon: Icon, label, color }) => (
            <button
              key={label}
              onClick={() => setSearchTerm(label)}
              className="flex flex-col items-center p-3 bg-gray-50 rounded-lg"
            >
              <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center text-white mb-2`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="px-4 py-6">
        {searchTerm && (
          <p className="text-sm text-gray-500 mb-4">
            Résultats pour "{searchTerm}"
          </p>
        )}

        {filteredFAQs.length > 0 ? (
          <div className="space-y-4">
            {filteredFAQs.map((category, catIndex) => (
              <div key={catIndex} className="bg-white rounded-xl overflow-hidden border border-gray-100">
                {/* En-tête catégorie */}
                <button
                  onClick={() => toggleCategory(catIndex)}
                  className="w-full flex items-center justify-between p-4 bg-gray-50"
                >
                  <div className="flex items-center gap-2">
                    <category.icon className="w-5 h-5 text-[#E10600]" />
                    <span className="font-semibold text-gray-900">{category.title}</span>
                  </div>
                  {openCategories[catIndex] ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>

                {/* Questions de la catégorie */}
                {openCategories[catIndex] && (
                  <div className="divide-y divide-gray-100">
                    {category.questions.map((item, qIndex) => {
                      const questionId = `${catIndex}-${qIndex}`
                      return (
                        <div key={qIndex} className="p-4">
                          <button
                            onClick={() => toggleQuestion(questionId)}
                            className="w-full flex items-start justify-between gap-2 text-left"
                          >
                            <span className="text-sm font-medium text-gray-900 flex-1">
                              {item.q}
                            </span>
                            {openQuestions[questionId] ? (
                              <ChevronUp className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                            )}
                          </button>
                          
                          {openQuestions[questionId] && (
                            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                              {item.a}
                            </p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-8 text-center">
            <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Aucune question trouvée</p>
            <button
              onClick={() => setSearchTerm('')}
              className="mt-3 text-[#E10600] text-sm"
            >
              Voir toutes les questions
            </button>
          </div>
        )}
      </div>

      {/* Contact support */}
      <div className="px-4 py-4">
        <div className="bg-gradient-to-r from-[#E10600]/5 to-[#FF4D4D]/5 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-2">Vous n'avez pas trouvé votre réponse ?</h3>
          <p className="text-sm text-gray-600 mb-4">
            Notre équipe est là pour vous aider. Contactez-nous directement.
          </p>
          <div className="flex flex-col gap-2">
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 bg-[#E10600] text-white py-3 rounded-xl font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              Contacter le support
            </Link>
            <a
              href="mailto:support@askcars.com"
              className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-medium"
            >
              <Mail className="w-4 h-4" />
              support@askcars.com
            </a>
          </div>
        </div>
      </div>

      {/* Articles populaires */}
      <div className="px-4 py-4">
        <h3 className="font-semibold text-gray-900 mb-3">Articles populaires</h3>
        <div className="space-y-2">
          {[
            { icon: FileText, title: "Comment publier une annonce ?", link: "#" },
            { icon: Video, title: "Comment ajouter une vidéo ?", link: "#" },
            { icon: Shield, title: "Conseils de sécurité", link: "#" }
          ].map((item, idx) => (
            <Link
              key={idx}
              to={item.link}
              className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100"
            >
              <div className="w-8 h-8 bg-[#E10600]/10 rounded-full flex items-center justify-center">
                <item.icon className="w-4 h-4 text-[#E10600]" />
              </div>
              <span className="text-sm font-medium">{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}