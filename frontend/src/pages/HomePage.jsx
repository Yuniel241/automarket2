// src/pages/HomePage.jsx
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Search, ShoppingCart, KeyRound, CalendarClock, PhoneCall, CarFront, 
  Shield, Star, TrendingUp, Users, ChevronRight, ChevronLeft, Zap,
  MessageCircle, CheckCircle, Award, Clock, PlusCircle 
} from 'lucide-react'

import Toyota_icone from '../assets/icone/Toyota_icone.png'
import Mercedes_icone from '../assets/icone/Mercedes_icone.png'
import BMW_icone from '../assets/icone/BMW_icone.png'
import Peugeot_icone from '../assets/icone/Peugeot_icone.png'
import Renault_icone from '../assets/icone/Renault_icone.png'
import Hyundai_icone from '../assets/icone/Hyundai_icone.png'
import Kia_icone from '../assets/icone/KIA_icone.png'
import Nissan_icone from '../assets/icone/Nissan_icone.png'
import heroCar from '../assets/hero-car.png'
import { listingsApi } from '../api/listings'

const POPULAR_BRANDS = [
  { name: 'Toyota', src: Toyota_icone, count: 1234 },
  { name: 'Mercedes', src: Mercedes_icone, count: 856 },
  { name: 'BMW', src: BMW_icone, count: 743 },
  { name: 'Peugeot', src: Peugeot_icone, count: 621 },
  { name: 'Renault', src: Renault_icone, count: 589 },
  { name: 'Hyundai', src: Hyundai_icone, count: 432 },
  { name: 'Kia', src: Kia_icone, count: 398 },
  { name: 'Nissan', src: Nissan_icone, count: 376 },
]

const LISTING_TYPES = [
  { value: '', label: 'Tout', Icon: Search, color: 'gray' },
  { value: 'VENTE', label: 'Acheter', Icon: ShoppingCart, color: 'emerald' },
  { value: 'LOCATION_COURTE', label: 'Louer', Icon: KeyRound, color: 'blue' },
  { value: 'LOCATION_LONGUE', label: 'Location longue', Icon: CalendarClock, color: 'purple' },
]

const STATS = [
  { icon: CarFront, value: '5000+', label: 'Annonces actives' },
  { icon: Users, value: '1500+', label: 'Vendeurs vérifiés' },
  { icon: TrendingUp, value: '12k', label: 'Mises en relation' },
  { icon: Shield, value: '100%', label: 'Profil vérifié' },
]

const TESTIMONIALS = [
  {
    name: 'Amadou Diallo',
    location: 'Dakar',
    text: 'J\'ai vendu ma voiture en 3 jours grâce à Ask_Cars. L\'acheteur m\'a contacté directement sur WhatsApp !',
    rating: 5,
    avatar: null,
  },
  {
    name: 'Fatou Ndiaye',
    location: 'Abidjan',
    text: 'Plateforme très fiable. J\'ai loué une voiture pour mes vacances, transaction sécurisée et vendeur professionnel.',
    rating: 5,
    avatar: null,
  },
  {
    name: 'Marc Kouassi',
    location: 'Libreville',
    text: 'Interface simple et efficace. Les filtres sont très pratiques pour trouver exactement ce qu\'on cherche.',
    rating: 4,
    avatar: null,
  },
]

export default function HomePage() {
  const [keyword, setKeyword] = useState('')
  const [listingType, setListingType] = useState('')
  const [currentSlide, setCurrentSlide] = useState(0)
  const [featuredListings, setFeaturedListings] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const brandsScrollRef = useRef(null)

  useEffect(() => {
    // Charger quelques annonces en vedette
    const fetchFeatured = async () => {
      setLoading(true)
      try {
        const res = await listingsApi.getAll({ 
          limit: 6,
          sortBy: 'createdAt',
          sortOrder: 'desc',
          featured: true 
        })
        setFeaturedListings(res.data.data || [])
      } catch (error) {
        console.error('Erreur chargement annonces', error)
      } finally {
        setLoading(false)
      }
    }
    fetchFeatured()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (keyword) params.set('keyword', keyword)
    if (listingType) params.set('listingType', listingType)
    navigate(`/listings?${params.toString()}`)
  }

  const scrollBrands = (direction) => {
    if (brandsScrollRef.current) {
      const scrollAmount = 200
      brandsScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className=" pb-20 md:pb-0 bg-gradient-to-b from-white to-gray-50">
      
      {/* HERO SECTION MODERNE */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#E10600] to-[#FF4D4D] text-white px-4 py-10 md:py-12">
        {/* Éléments décoratifs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32" aria-hidden="true"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-48 -translate-x-48" aria-hidden="true"></div>
        
        <div className="relative max-w-7xl mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="text-left">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium mb-3">
                 Marketplace auto N°1 en Afrique
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 leading-tight">
                Trouvez votre <span className="text-yellow-300">voiture idéale</span>
              </h1>
              
              <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 max-w-xl">
                Achetez, vendez ou louez en toute confiance. Mettez-vous en relation rapidement avec des acheteurs et vendeurs vérifiés.
              </p>

              {/* Stats rapides */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {STATS.slice(0, 2).map((stat, idx) => (
                  <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                    <stat.icon className="w-5 h-5 mb-1" />
                    <p className="font-bold text-lg">{stat.value}</p>
                    <p className="text-xs text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Barre de recherche améliorée */}

            </div>

            {/* Image hero */}
            <div className="hidden md:block relative">
              <img 
                src={heroCar} 
                alt="Voiture de luxe" 
                className="w-full h-auto animate-float"
              />
              {/* Badge flottant */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-3 shadow-xl animate-pulse">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <div>
                    <p className="text-xs text-gray-500">Vendeurs vérifiés</p>
                    <p className="font-bold text-gray-900">1500+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="inline-flex p-3 bg-[#E10600]/10 rounded-full mb-2">
                <stat.icon className="w-5 h-5 text-[#E10600]" />
              </div>
              <p className="font-bold text-xl text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUES POPULAIRES */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Marques populaires</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => scrollBrands('left')}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scrollBrands('right')}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={brandsScrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
          style={{ scrollBehavior: 'smooth' }}
        >
          {POPULAR_BRANDS.map(({ name, src, count }) => (
            <button
              key={name}
              onClick={() => navigate(`/listings?brand=${name}`)}
              className="flex-shrink-0 bg-white border border-gray-100 rounded-xl p-4 text-center hover:border-[#E10600] hover:shadow-lg transition-all group min-w-[100px]"
            >
              <div className="mb-2 flex justify-center">
                <img src={src} alt={name} className="w-12 h-12 group-hover:scale-110 transition-transform" />
              </div>
              <div className="font-semibold text-gray-900 text-sm">{name}</div>
              <div className="text-xs text-gray-400 mt-1">{count} annonces</div>
            </button>
          ))}
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="bg-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Comment ça marche en 3 étapes ?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                Icon: Search, 
                title: '1. Recherchez', 
                desc: 'Filtrez par marque, prix, ville et type d\'annonce pour trouver la voiture idéale',
                color: 'from-blue-500 to-blue-600'
              },
              { 
                Icon: MessageCircle, 
                title: '2. Contactez', 
                desc: 'Appelez ou écrivez directement via WhatsApp, Messenger ou message privé',
                color: 'from-green-500 to-green-600'
              },
              { 
                Icon: CarFront, 
                title: '3. Roulez !', 
                desc: "Finalisez l'accord avec le vendeur et organisez la prise en main du véhicule",
                color: 'from-[#E10600] to-[#FF4D4D]'
              },
            ].map(({ Icon, title, desc, color }) => (
              <div key={title} className="relative group">
                <div className={`absolute inset-0 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />
                <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all">
                  <div className={`inline-flex p-4 bg-gradient-to-r ${color} rounded-xl text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{title}</h3>
                  <p className="text-sm text-gray-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Pourquoi choisir Ask_Cars ?
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Shield, label: 'Mise en relation fiable', desc: 'Contactez directement acheteurs/vendeurs' },
              { icon: CheckCircle, label: 'Vendeurs vérifiés', desc: 'Identité confirmée' },
              { icon: Zap, label: 'Rapide & facile', desc: 'Annonce en 2 min' },
              { icon: Award, label: 'Garantie', desc: 'Véhicules inspectés' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-white border border-gray-100 rounded-xl p-4 text-center hover:border-[#E10600] transition-all">
                <div className="inline-flex p-2 bg-[#E10600]/10 rounded-full mb-2">
                  <Icon className="w-4 h-4 text-[#E10600]" />
                </div>
                <p className="font-semibold text-sm">{label}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA VENDEUR */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-[#E10600] to-[#FF4D4D] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32"></div>
          
          <div className="relative z-10 text-center md:text-left md:flex items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Vous vendez ou louez un véhicule ?
              </h2>
              <p className="text-white/90">
                Publiez gratuitement en 2 minutes et touchez des milliers d'acheteurs
              </p>
            </div>
            <button
              onClick={() => navigate('/publish')}
              className="bg-white text-[#E10600] font-bold px-8 py-3 rounded-xl hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2 mx-auto md:mx-0"
            >
              <PlusCircle className="w-5 h-5" />
              Publier une annonce
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}