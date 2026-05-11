// src/pages/BlogPage.jsx
import { useState } from 'react'
import { 
  Search, Calendar, Clock, User, Tag, ChevronRight, 
  BookOpen, TrendingUp, Shield, Phone, FileText, ArrowRight
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// Articles fictifs pour la démo
const ARTICLES = [
  {
    id: 1,
    title: "Comment bien acheter une voiture d'occasion au Sénégal ?",
    excerpt: "Les points essentiels à vérifier avant d'acheter une voiture d'occasion à Dakar ou ailleurs.",
    category: "Guide d'achat",
    author: "Ibrahim Diallo",
    date: "15 Mars 2024",
    readTime: "5 min",
    image: null,
    popular: true
  },
  {
    id: 2,
    title: "Les documents obligatoires pour vendre sa voiture en Côte d'Ivoire",
    excerpt: "Tout ce qu'il faut savoir sur les démarches administratives pour une vente en règle.",
    category: "Administratif",
    author: "Aminata Fall",
    date: "10 Mars 2024",
    readTime: "4 min",
    image: null
  },
  {
    id: 3,
    title: "Voiture électrique en Afrique : est-ce le bon moment ?",
    excerpt: "Analyse du marché des véhicules électriques et hybrides sur le continent.",
    category: "Tendances",
    author: "Mamadou Sow",
    date: "5 Mars 2024",
    readTime: "7 min",
    image: null,
    popular: true
  },
  {
    id: 4,
    title: "Comment négocier le prix d'une voiture avec un vendeur particulier",
    excerpt: "Techniques et astuces pour obtenir le meilleur prix sans se fâcher.",
    category: "Conseils",
    author: "Fatou Ndiaye",
    date: "28 Février 2024",
    readTime: "6 min",
    image: null
  },
  {
    id: 5,
    title: "Location de voiture : ce qu'il faut vérifier avant de signer",
    excerpt: "Guide complet pour une location sans mauvaise surprise.",
    category: "Location",
    author: "Marc Kouassi",
    date: "20 Février 2024",
    readTime: "5 min",
    image: null
  },
  {
    id: 6,
    title: "Les arnaques les plus courantes sur le marché de l'occasion",
    excerpt: "Comment les reconnaître et les éviter pour acheter en toute sécurité.",
    category: "Sécurité",
    author: "Ibrahim Diallo",
    date: "15 Février 2024",
    readTime: "8 min",
    image: null,
    popular: true
  }
]

const CATEGORIES = [
  { name: "Tous", icon: BookOpen },
  { name: "Guide d'achat", icon: FileText },
  { name: "Conseils", icon: Shield },
  { name: "Tendances", icon: TrendingUp },
  { name: "Administratif", icon: FileText },
  { name: "Location", icon: Phone },
]

export default function BlogPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tous')

  const filteredArticles = ARTICLES.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'Tous' || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const popularArticles = ARTICLES.filter(a => a.popular)

  return (
    <div className="pb-24 bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Blog Ask_Cars</h1>
          <p className="text-sm text-gray-500">
            Conseils, tendances et actualités pour bien acheter et vendre votre véhicule en Afrique.
          </p>

          {/* Barre de recherche */}
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="search"
              placeholder="Rechercher un article..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-gray-100 border-0 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#E10600]"
            />
          </div>
        </div>
      </div>

      {/* Catégories */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {CATEGORIES.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => setSelectedCategory(name)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === name
                  ? 'bg-[#E10600] text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Articles populaires (si aucun filtre) */}
        {searchTerm === '' && selectedCategory === 'Tous' && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#E10600]" />
              Articles populaires
            </h2>
            <div className="space-y-3">
              {popularArticles.map(article => (
                <div
                  key={article.id}
                  onClick={() => navigate(`/blog/${article.id}`)}
                  className="bg-white border border-gray-100 rounded-xl p-4 active:scale-[0.99] transition-transform"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#E10600]/20 to-[#FF4D4D]/20 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-[#E10600]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-medium bg-[#E10600]/10 text-[#E10600] px-2 py-0.5 rounded-full">
                          {article.category}
                        </span>
                        <span className="text-[10px] text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-400 flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {article.author}
                        </span>
                        <span className="text-[10px] text-gray-400">{article.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Liste de tous les articles */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            {filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''}
          </h2>
          
          <div className="space-y-3">
            {filteredArticles.map(article => (
              <div
                key={article.id}
                onClick={() => navigate(`/blog/${article.id}`)}
                className="bg-white border border-gray-100 rounded-xl p-4 active:scale-[0.99] transition-transform"
              >
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-medium bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
                        {article.category}
                      </span>
                      <span className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {article.date}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {article.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredArticles.length === 0 && (
              <div className="bg-white rounded-xl p-8 text-center">
                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Aucun article trouvé</p>
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedCategory('Tous')
                  }}
                  className="mt-3 text-[#E10600] text-sm"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-8 bg-gradient-to-r from-[#E10600] to-[#FF4D4D] rounded-xl p-5 text-white">
          <h3 className="font-bold text-lg mb-1">Restez informé</h3>
          <p className="text-sm text-white/90 mb-4">
            Recevez les derniers articles directement dans votre boîte mail.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-3 py-2 rounded-lg text-gray-900 text-sm"
            />
            <button className="bg-white text-[#E10600] px-4 py-2 rounded-lg font-medium text-sm">
              S'abonner
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}