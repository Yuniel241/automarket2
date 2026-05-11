// src/components/listings/ListingCard.jsx
import { Link, useNavigate } from 'react-router-dom'
import { MapPin, CheckCircle2, Heart, Fuel, Gauge, Calendar, Settings, Star, Shield, Camera } from 'lucide-react'
import { formatPrice, formatMileage, getPricePeriodSuffix, LISTING_TYPE_LABELS, CONDITION_LABELS } from '../../utils/format'
import carIcon from '../../assets/icone/car.svg'
import { useState } from 'react'

export default function ListingCard({ listing, featured = false }) {
  const navigate = useNavigate()
  const [imageError, setImageError] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  
  const img = listing.images?.[0]
  const typeInfo = LISTING_TYPE_LABELS[listing.listingType] || LISTING_TYPE_LABELS.VENTE
  const condInfo = CONDITION_LABELS[listing.condition]
  const isNew = new Date(listing.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Moins de 7 jours

  const handleLike = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsLiked(!isLiked)
    // Ici tu peux ajouter l'appel API pour sauvegarder le favori
  }

  return (
    <Link to={`/listings/${listing.id}`}>
      <div className={`
        group relative bg-white rounded-2xl overflow-hidden 
        transition-all duration-300 hover:shadow-xl hover:shadow-black/5
        active:scale-[0.98] touch-manipulation
        ${featured ? 'border-2 border-[#E10600]' : 'border border-gray-100'}
      `}>
        {/* Badge "À la une" */}
        {featured && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
              <Star className="w-3 h-3" />
              À LA UNE
            </span>
          </div>
        )}

        {/* Image Container */}
        <div className="relative aspect-[16/10] sm:aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {img && !imageError ? (
            <img
              src={img.url}
              alt={`${listing.brand} ${listing.model} ${listing.year}`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <img src={carIcon} alt="Ask_Cars" className="w-16 h-16 opacity-30" />
              <span className="text-xs text-gray-400 mt-2">Aucune image</span>
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Badges flottants */}
          <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
            <span className={`${typeInfo.color} text-xs font-bold px-2.5 py-1 rounded-full shadow-lg`}>
              {typeInfo.short}
            </span>
            {listing.condition === 'NEUF' && (
              <span className={`${condInfo.color} text-xs font-bold px-2.5 py-1 rounded-full shadow-lg`}>
                {condInfo.label}
              </span>
            )}
            {isNew && (
              <span className="bg-blue-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg animate-pulse">
                NOUVEAU
              </span>
            )}
          </div>

          {/* Bouton like */}
          <button
            onClick={handleLike}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          >
            <Heart className={`w-4 h-4 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </button>

          {/* Nombre de photos */}
          {listing.images?.length > 0 && (
            <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <Camera className="w-3 h-3" />
              {listing.images.length}
            </div>
          )}

          {/* Statut VENDU/LOUÉ */}
          {(listing.status === 'SOLD' || listing.status === 'RENTED') && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
              <span className="bg-red-500 text-white font-bold text-lg px-6 py-2 rounded-full transform -rotate-12 shadow-xl">
                {listing.status === 'SOLD' ? 'VENDU' : 'LOUÉ'}
              </span>
            </div>
          )}
        </div>

        {/* Contenu */}
        <div className="p-4">
          {/* Prix et vérification */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[#E10600]">
                {formatPrice(listing.price, listing.currency)}
              </span>
              {listing.listingType !== 'VENTE' && listing.pricePeriod && (
                <span className="text-sm font-normal text-gray-400">
                  {getPricePeriodSuffix(listing.pricePeriod)}
                </span>
              )}
            </div>
            {listing.user?.isVerified && (
              <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 text-xs px-2 py-1 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                <span className="font-medium">Vérifié</span>
              </div>
            )}
          </div>

          {/* Titre */}
          <h3 className="font-semibold text-gray-900 text-base mb-1 line-clamp-1">
            {listing.brand} {listing.model} {listing.year}
          </h3>
          <p className="text-sm text-gray-500 mb-3 line-clamp-1">{listing.title}</p>

          {/* Caractéristiques */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
            <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2 py-1.5 rounded-lg min-w-0">
              <Gauge className="w-3.5 h-3.5 text-gray-400" />
              <span className="truncate">{formatMileage(listing.mileage)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2 py-1.5 rounded-lg min-w-0">
              <Fuel className="w-3.5 h-3.5 text-gray-400" />
              <span className="truncate">{listing.fuel}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2 py-1.5 rounded-lg min-w-0">
              <Settings className="w-3.5 h-3.5 text-gray-400" />
              <span className="truncate">{listing.transmission === 'MANUELLE' ? 'Manuelle' : 'Auto'}</span>
            </div>
          </div>

          {/* Footer avec vendeur et localisation */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pt-2 border-t border-gray-100">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              {listing.user && (
                <button
                  type="button"
                  onClick={(e) => { 
                    e.preventDefault(); 
                    e.stopPropagation(); 
                    navigate(getVendorPath(listing.user))
                  }}
                  className="flex items-center gap-1.5 hover:text-[#E10600] transition-colors shrink-0"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#E10600] to-[#FF4D4D] flex items-center justify-center text-white text-xs font-bold overflow-hidden">
                    {listing.user.avatar ? (
                      <img src={listing.user.avatar} alt="" className="w-full h-full object-cover" />
                    ) : (
                      listing.user.firstName?.[0]?.toUpperCase() || '?'
                    )}
                  </div>
                  <span className="text-xs font-medium truncate max-w-[90px]">
                    {listing.user.firstName || 'Vendeur'}
                  </span>
                </button>
              )}
              <div className="flex items-center gap-1 text-xs text-gray-500 min-w-0">
                <MapPin className="w-3 h-3 shrink-0" />
                <span className="truncate max-w-[90px]">{listing.city || listing.country}</span>
              </div>
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap">
              {new Date(listing.createdAt).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'short'
              })}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}