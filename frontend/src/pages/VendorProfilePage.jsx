// src/pages/VendorProfilePage.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { usersApi } from '../api/users'
import { useAuth } from '../context/AuthContext'
import ListingCard from '../components/listings/ListingCard'
import { buildWhatsAppLink, buildMessengerLink, getCountry, formatPhoneNumber } from '../utils/format'

import {
  MapPin,
  Car,
  Smartphone,
  Phone,
  MessageCircle,
  Share2,
  Calendar,
  CheckCircle,
  Star,
  Award,
  Clock,
  Mail,
  Copy,
  ChevronLeft,
  Shield,
  Facebook,
  Instagram,
  Globe,
  Users,
  Eye,
  ThumbsUp
} from 'lucide-react'

export default function VendorProfilePage() {
  const { identifier } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [vendor, setVendor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('listings') // 'listings' ou 'about'

  useEffect(() => {
    usersApi.getPublicProfile(identifier)
      .then((r) => setVendor(r.data.data))
      .catch(() => navigate('/listings'))
      .finally(() => setLoading(false))
  }, [identifier, navigate])

  const handleShare = () => {
    const pageUrl = window.location.href
    const shareData = {
      title: `${vendor?.firstName} ${vendor?.lastName} sur Ask_Cars`,
      text: `Découvrez les annonces de ${vendor?.firstName} ${vendor?.lastName} sur Ask_Cars`,
      url: pageUrl
    }

    if (navigator.share) {
      navigator.share(shareData).catch(() => {})
    } else {
      navigator.clipboard.writeText(pageUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pb-24">
        <div className="bg-white px-4 py-3 border-b border-gray-100">
          <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
        <div className="px-4 py-6">
          <div className="flex gap-4 items-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gray-200 animate-pulse" />
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-gray-200 rounded w-1/2 animate-pulse" />
              <div className="h-3 bg-gray-200 rounded w-1/3 animate-pulse" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[4/3] bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!vendor) return null

  const countryInfo = getCountry(vendor.country)
  const isOwnProfile = user && (user.id === vendor.id || user.slug === vendor.slug)
  const memberSince = new Date(vendor.createdAt).toLocaleDateString('fr-FR', { 
    year: 'numeric', 
    month: 'long' 
  })

  const totalViews = vendor.listings?.reduce((acc, l) => acc + (l.views || 0), 0) || 0
  const activeListings = vendor.listings?.filter(l => l.status === 'ACTIVE') || []
  const soldListings = vendor.listings?.filter(l => l.status === 'SOLD' || l.status === 'RENTED') || []

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header avec retour et partage */}
      <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-3 z-10">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-1">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-sm truncate max-w-[200px]">
            Profil de {vendor.firstName}
          </h1>
          <button onClick={handleShare} className="p-1">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Copie réussie toast */}
      {copied && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-4 py-2 rounded-full shadow-lg z-50">
          Lien copié !
        </div>
      )}

      {/* En-tête profil */}
      <div className="bg-white border-b border-gray-100 px-4 py-6">
        <div className="flex items-start gap-4">
          {/* Avatar avec badge vérifié */}
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#E10600] to-[#FF4D4D] flex items-center justify-center text-3xl font-bold text-white overflow-hidden">
              {vendor.avatar ? (
                <img src={vendor.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                vendor.firstName?.[0]?.toUpperCase() || '?'
              )}
            </div>
            {vendor.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1 border-2 border-white">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
            )}
          </div>

          {/* Infos principales */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-gray-900">
                {vendor.firstName} {vendor.lastName}
              </h1>
              {vendor.isVerified && (
                <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                  Vérifié
                </span>
              )}
            </div>

            <p className="text-sm text-gray-500 flex items-center gap-1 mb-2">
              <MapPin className="w-4 h-4" />
              {vendor.city}{countryInfo ? `, ${countryInfo.name}` : ''}
            </p>

            {/* Stats rapides */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <Car className="w-4 h-4 text-gray-400" />
                <span className="font-medium">{activeListings.length} actives</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4 text-gray-400" />
                <span className="font-medium">{totalViews} vues</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="font-medium">{new Date(vendor.createdAt).getFullYear()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        {vendor.bio && (
          <div className="mt-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-700 leading-relaxed">{vendor.bio}</p>
          </div>
        )}

        {/* Boutons de contact */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {vendor.whatsapp && (
            <a
              href={buildWhatsAppLink(vendor.whatsapp, `Bonjour ${vendor.firstName}, je suis intéressé par vos annonces sur Ask_Cars`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-[#25D366] text-white rounded-xl text-sm font-medium hover:bg-[#20ba5a] transition-colors"
            >
              <Smartphone className="w-4 h-4" />
              WhatsApp
            </a>
          )}
          
          {vendor.phone && (
            <a
              href={`tel:${vendor.phone}`}
              className="flex items-center justify-center gap-2 p-3 border-2 border-[#E10600] text-[#E10600] rounded-xl text-sm font-medium hover:bg-[#E10600] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              Appeler
            </a>
          )}

          {vendor.messenger && (
            <a
              href={buildMessengerLink(vendor.messenger)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-[#0084FF] text-white rounded-xl text-sm font-medium hover:bg-[#0070dd] transition-colors col-span-2"
            >
              <MessageCircle className="w-4 h-4" />
              Messenger
            </a>
          )}
        </div>

        {/* Modifier le profil (propriétaire) */}
        {isOwnProfile && (
          <Link
            to="/profile/edit"
            className="mt-3 w-full flex items-center justify-center gap-2 p-3 bg-[#E10600] text-white rounded-xl text-sm font-medium hover:bg-[#C00500] transition-colors"
          >
            <Shield className="w-4 h-4" />
            Modifier mon profil
          </Link>
        )}
      </div>

      {/* Statistiques détaillées */}
      <div className="px-4 py-4">
        <div className="bg-white rounded-xl p-4 shadow-sm grid grid-cols-3 gap-2">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#E10600]">{activeListings.length}</div>
            <div className="text-xs text-gray-500">Annonces actives</div>
          </div>
          <div className="text-center border-x border-gray-100">
            <div className="text-2xl font-bold text-green-600">{soldListings.length}</div>
            <div className="text-xs text-gray-500">Vendues/Louées</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{totalViews}</div>
            <div className="text-xs text-gray-500">Vues totales</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-4">
        <div className="flex gap-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('listings')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'listings'
                ? 'border-[#E10600] text-[#E10600]'
                : 'border-transparent text-gray-500'
            }`}
          >
            <Car className="w-4 h-4 inline mr-1" />
            Annonces ({activeListings.length})
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'about'
                ? 'border-[#E10600] text-[#E10600]'
                : 'border-transparent text-gray-500'
            }`}
          >
            <Users className="w-4 h-4 inline mr-1" />
            À propos
          </button>
        </div>
      </div>

      {/* Contenu des tabs */}
      {activeTab === 'listings' ? (
        <div className="px-4">
          {activeListings.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Car className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-900 font-medium mb-1">Aucune annonce active</p>
              <p className="text-sm text-gray-500">
                {isOwnProfile 
                  ? "Publiez votre première annonce pour commencer"
                  : "Ce vendeur n'a pas d'annonces pour le moment"}
              </p>
              {isOwnProfile && (
                <Link
                  to="/publish"
                  className="inline-block mt-4 bg-[#E10600] text-white px-6 py-2 rounded-xl text-sm font-medium"
                >
                  Publier une annonce
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {activeListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="px-4 space-y-4">
          {/* Informations de contact */}
          <div className="bg-white rounded-xl p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Coordonnées</h3>
            <div className="space-y-3">
              {vendor.email && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <Mail className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <a href={`mailto:${vendor.email}`} className="text-sm text-[#E10600]">
                      {vendor.email}
                    </a>
                  </div>
                </div>
              )}

              {vendor.phone && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <Phone className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Téléphone</p>
                    <a href={`tel:${vendor.phone}`} className="text-sm text-gray-900">
                      {formatPhoneNumber(vendor.phone)}
                    </a>
                  </div>
                </div>
              )}

              {vendor.whatsapp && vendor.whatsapp !== vendor.phone && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Smartphone className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">WhatsApp</p>
                    <a href={`https://wa.me/${vendor.whatsapp.replace(/\D/g, '')}`} className="text-sm text-green-600">
                      {formatPhoneNumber(vendor.whatsapp)}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Réseaux sociaux */}
          {(vendor.facebook || vendor.instagram || vendor.website) && (
            <div className="bg-white rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Réseaux sociaux</h3>
              <div className="flex gap-2">
                {vendor.facebook && (
                  <a
                    href={vendor.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-3 bg-blue-600 text-white rounded-xl text-sm"
                  >
                    <Facebook className="w-4 h-4" />
                    Facebook
                  </a>
                )}
                {vendor.instagram && (
                  <a
                    href={vendor.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-3 bg-pink-600 text-white rounded-xl text-sm"
                  >
                    <Instagram className="w-4 h-4" />
                    Instagram
                  </a>
                )}
              </div>
              {vendor.website && (
                <a
                  href={vendor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-xl text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Globe className="w-4 h-4" />
                  {vendor.website.replace(/^https?:\/\//, '')}
                </a>
              )}
            </div>
          )}

          {/* Badges et certifications */}
          <div className="bg-white rounded-xl p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Badges</h3>
            <div className="space-y-2">
              {vendor.isVerified && (
                <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-sm text-green-700">Vendeur vérifié</p>
                    <p className="text-xs text-green-600">Identité confirmée</p>
                  </div>
                </div>
              )}
              
              {memberSince && (
                <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                  <Award className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-sm text-blue-700">Membre depuis</p>
                    <p className="text-xs text-blue-600">{memberSince}</p>
                  </div>
                </div>
              )}

              {soldListings.length >= 5 && (
                <div className="flex items-center gap-3 p-2 bg-yellow-50 rounded-lg">
                  <ThumbsUp className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium text-sm text-yellow-700">Vendeur expérimenté</p>
                    <p className="text-xs text-yellow-600">{soldListings.length} transactions réalisées</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Statistiques avancées */}
          <div className="bg-white rounded-xl p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Statistiques</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Inscrit le</span>
                <span className="font-medium">{new Date(vendor.createdAt).toLocaleDateString('fr-FR')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Dernière activité</span>
                <span className="font-medium">
                  {vendor.lastActive ? new Date(vendor.lastActive).toLocaleDateString('fr-FR') : 'Aujourd\'hui'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Taux de réponse</span>
                <span className="font-medium text-green-600">~ 2h</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}