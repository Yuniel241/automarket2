// src/pages/ListingDetailPage.jsx
import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { listingsApi } from '../api/listings'
import { useAuth } from '../context/AuthContext'
import ContactButtons from '../components/vendor/ContactButtons'
import { 
  MapPin, Trash2, Eye, Calendar, Phone, MessageCircle, 
  PlayCircle, Edit2, Car, ChevronLeft, Share2, Heart,
  Fuel, Gauge, Settings, Users, DoorOpen, Zap,
  CheckCircle, AlertCircle, Star, Copy, X
} from 'lucide-react'
import { 
  formatPrice, formatMileage, getPricePeriodSuffix, 
  LISTING_TYPE_LABELS, CONDITION_LABELS, getCountry, 
  getVendorPath 
} from '../utils/format'
import { messagesApi } from '../api/users'

export default function ListingDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentImg, setCurrentImg] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [showShareMenu, setShowShareMenu] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showContactDrawer, setShowContactDrawer] = useState(false)

  useEffect(() => {
    listingsApi.getById(id)
      .then((r) => setListing(r.data.data))
      .catch(() => navigate('/listings'))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!confirm('Supprimer définitivement cette annonce ?')) return
    setDeleting(true)
    try {
      await listingsApi.delete(id)
      navigate('/dashboard')
    } catch {
      alert('Erreur lors de la suppression')
      setDeleting(false)
    }
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing?.title,
        text: `Découvrez cette annonce sur Ask_Cars : ${listing?.title}`,
        url: window.location.href,
      })
    } else {
      setShowShareMenu(!showShareMenu)
    }
  }

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="pb-24 bg-white min-h-screen">
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
        <div className="aspect-[4/3] bg-gray-200 animate-pulse"></div>
        <div className="p-4 space-y-4">
          <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!listing) return null

  const isOwner = user?.id === listing?.userId
  const typeInfo = LISTING_TYPE_LABELS[listing.listingType] || LISTING_TYPE_LABELS.VENTE
  const condInfo = CONDITION_LABELS[listing.condition]
  const countryInfo = getCountry(listing.country)

  const specs = [
    { icon: Calendar, label: 'Année', value: listing.year },
    { icon: Gauge, label: 'Kilométrage', value: formatMileage(listing.mileage) },
    { icon: Fuel, label: 'Carburant', value: listing.fuel },
    { icon: Settings, label: 'Transmission', value: listing.transmission?.replace(/_/g, ' ') },
    listing.color && { icon: Car, label: 'Couleur', value: listing.color },
    listing.seats && { icon: Users, label: 'Places', value: `${listing.seats}` },
    listing.doors && { icon: DoorOpen, label: 'Portes', value: `${listing.doors}` },
    listing.power && { icon: Zap, label: 'Puissance', value: `${listing.power} ch` },
  ].filter(Boolean)

  return (
    <div className="pb-28 bg-white min-h-screen">
      {/* Header avec navigation et actions */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2">
              <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-gray-100">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div>
                <p className="text-sm font-semibold text-gray-900">Retour aux annonces</p>
                <p className="text-xs text-gray-500">{listing.brand} {listing.model}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
              </button>
              <div className="relative">
                <button
                  onClick={handleShare}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <Share2 className="w-5 h-5" />
                </button>

                {showShareMenu && !navigator.share && (
                  <div className="absolute right-0 top-10 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20 min-w-[160px]">
                    <button
                      onClick={copyLink}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50"
                    >
                      {copied ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copié !' : 'Copier le lien'}
                    </button>
                  </div>
                )}
              </div>
              <button
                onClick={() => navigate('/listings')}
                className="text-xs py-1 px-2 rounded-full border border-gray-200 hover:bg-gray-100"
              >
                Revenir à la recherche
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Galerie photos */}
      <div className="relative bg-gray-900">
        <div className="mx-auto w-full max-w-5xl rounded-2xl overflow-hidden">
          {listing.images?.length > 0 ? (
            <div className="w-full h-[40vh] md:h-[45vh] lg:h-[48vh] xl:h-[52vh] bg-gray-900">
              <img
                src={listing.images[currentImg].url}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-[40vh] md:h-[45vh] lg:h-[48vh] xl:h-[52vh] flex items-center justify-center bg-gray-100">
              <Car className="w-16 h-16 text-gray-300" />
            </div>
          )}
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className={`${typeInfo.color} text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
            {typeInfo.short}
          </span>
          <span className={`${condInfo.color} text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
            {condInfo.label}
          </span>
        </div>

        {/* Compteur photos */}
        {listing.images?.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
            {currentImg + 1} / {listing.images.length}
          </div>
        )}
      </div>

      {/* Miniatures */}
      {listing.images?.length > 1 && (
        <div className="flex gap-2 p-3 overflow-x-auto">
          {listing.images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setCurrentImg(i)}
              className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-colors ${
                i === currentImg ? 'border-[#E10600]' : 'border-transparent'
              }`}
            >
              <img src={img.url} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Contenu principal */}
      <div className="max-w-5xl mx-auto px-4 py-3">
        {/* Prix et localisation */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
          <div>
            <p className="text-2xl font-bold text-[#E10600]">
              {formatPrice(listing.price, listing.currency)}
              {listing.listingType !== 'VENTE' && listing.pricePeriod && (
                <span className="text-sm font-normal text-gray-500 ml-1">
                  {getPricePeriodSuffix(listing.pricePeriod)}
                </span>
              )}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{listing.city}{countryInfo ? `, ${countryInfo.name}` : ''}</span>
            </div>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-1 text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {listing.views || 0} vues
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(listing.createdAt).toLocaleDateString('fr-FR')}
            </div>
          </div>
        </div>

        {/* Titre */}
        <h1 className="text-xl font-bold text-gray-900 mb-4">{listing.title}</h1>

        {/* Caractéristiques en grille */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {specs.map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-gray-50 rounded-lg p-2">
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                <Icon className="w-3 h-3" />
                {label}
              </div>
              <p className="font-medium text-sm">{value}</p>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mb-4">
          <h2 className="font-semibold text-gray-900 mb-2">Description</h2>
          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
            {listing.description}
          </p>
        </div>

        {/* Vidéo */}
        {listing.videoUrl && (
          <div className="mb-4">
            <a
              href={listing.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl p-3 hover:bg-gray-100 transition-colors"
            >
              <PlayCircle className="w-8 h-8 text-[#E10600] flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm">Voir la vidéo du véhicule</p>
                <p className="text-xs text-gray-500 truncate">{listing.videoUrl}</p>
              </div>
            </a>
          </div>
        )}

        {/* Vendeur */}
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <button
            type="button"
            onClick={() => setShowContactDrawer(true)}
            className="w-full text-left flex items-start gap-3"
          >
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#E10600] to-[#FF4D4D] flex items-center justify-center text-white font-bold text-xl overflow-hidden">
              {listing.user.avatar ? (
                <img src={listing.user.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                listing.user.firstName?.[0] || '?'
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-900 truncate">
                  {listing.user.firstName} {listing.user.lastName}
                </p>
                {listing.user.isVerified && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                    Vérifié
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 truncate">
                <MapPin className="w-3 h-3" />
                {listing.user.city || 'Localisation non spécifiée'}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {listing.user._count?.listings || 0} annonce(s)
              </p>
            </div>
          </button>
          <div className="mt-2 flex gap-2">
            <Link
              to={getVendorPath(listing.user)}
              className="inline-flex items-center gap-1 text-xs border border-gray-200 rounded-full px-3 py-1.5 hover:border-[#E10600] hover:text-[#E10600]"
            >
              <Eye className="w-3 h-3" /> Voir profil
            </Link>
            <button
              type="button"
              onClick={() => setShowContactDrawer(true)}
              className="inline-flex items-center gap-1 text-xs bg-[#E10600] text-white rounded-full px-3 py-1.5 hover:bg-[#C00500]"
            >
              <MessageCircle className="w-3 h-3" /> Contacter
            </button>
          </div>
        </div>

        {/* Actions pour le propriétaire */}
        {isOwner && (
          <div className="flex gap-2 mb-4">
            <Link
              to={`/listings/${listing.id}/edit`}
              className="flex-1 bg-[#E10600] text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              Modifier
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1 bg-red-500 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {deleting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Floating contact call-to-action */}
      {!isOwner && (
        <button
          onClick={() => setShowContactDrawer(true)}
          className="fixed bottom-4 right-4 z-30 flex items-center gap-2 bg-[#E10600] text-white py-2.5 px-4 rounded-full shadow-2xl md:hidden"
        >
          <MessageCircle className="w-4 h-4" />
          Contacter
        </button>
      )}

      {showContactDrawer && (
        <div className="fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowContactDrawer(false)} />
          <div className="relative ml-auto w-full max-w-md h-full bg-white shadow-2xl p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">Contacter le vendeur</h3>
                <p className="text-xs text-gray-500">{listing.user.firstName} {listing.user.lastName}</p>
              </div>
              <button onClick={() => setShowContactDrawer(false)} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mb-4">
              <button
                onClick={() => setShowContactDrawer(false)}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
              >
                <ChevronLeft className="w-4 h-4" />
                Retour à l'annonce
              </button>
            </div>
            <ContactButtons vendor={listing.user} listing={listing} />
          </div>
        </div>
      )}

      {/* Copie réussie toast */}
      {copied && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-4 py-2 rounded-full shadow-lg z-50">
          Lien copié !
        </div>
      )}
    </div>
  )
}