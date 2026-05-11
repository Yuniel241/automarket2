// src/pages/DashboardPage.jsx
import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  CheckCircle2, ClipboardList, Trophy, PauseCircle, MessageCircle, 
  Car, Eye, Edit, Trash2, PlusCircle, Filter, MoreVertical,
  AlertCircle, TrendingUp, Users, Calendar, Share2
} from 'lucide-react'
import { listingsApi } from '../api/listings'
import { useAuth } from '../context/AuthContext'
import { formatPrice, getPricePeriodSuffix, LISTING_TYPE_LABELS, getVendorPath } from '../utils/format'

const STATUS = {
  ACTIVE:  { label: 'Active',   color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  SOLD:    { label: 'Vendue',   color: 'bg-blue-100 text-blue-700', icon: Trophy },
  RENTED:  { label: 'Louée',    color: 'bg-purple-100 text-purple-700', icon: Trophy },
  PAUSED:  { label: 'En pause', color: 'bg-yellow-100 text-yellow-700', icon: PauseCircle },
}

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [listings, setListings] = useState([])
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')
  const [showActions, setShowActions] = useState(null)
  const [stats, setStats] = useState({
    totalViews: 0,
    totalMessages: 0,
    recentViews: 0
  })

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await listingsApi.getMyListings({ status: filter || undefined })
      setListings(res.data.data)
      setPagination(res.data.pagination)
      
      // Calculer les stats
      const views = res.data.data.reduce((acc, l) => acc + (l.views || 0), 0)
      const messages = res.data.data.reduce((acc, l) => acc + (l.messageCount || 0), 0)
      setStats({
        totalViews: views,
        totalMessages: messages,
        recentViews: Math.floor(views * 0.3) // Approximation
      })
    } finally { 
      setLoading(false) 
    }
  }

  useEffect(() => { fetch() }, [filter])

  const del = async (id) => {
    if (!confirm('Supprimer définitivement cette annonce ?')) return
    try {
      await listingsApi.delete(id)
      fetch()
    } catch (e) {
      alert('Erreur lors de la suppression')
    }
  }

  const setStatus = async (id, status) => {
    try {
      await listingsApi.update(id, { status })
      fetch()
    } catch (e) {
      alert('Erreur lors de la mise à jour')
    }
    setShowActions(null)
  }

  const { totalCount, activeCount, soldCount, rentedCount, pausedCount } = useMemo(() => {
    const total = pagination?.total ?? listings.length
    const active = listings.filter((l) => l.status === 'ACTIVE').length
    const sold = listings.filter((l) => l.status === 'SOLD').length
    const rented = listings.filter((l) => l.status === 'RENTED').length
    const paused = listings.filter((l) => l.status === 'PAUSED').length
    return { totalCount: total, activeCount: active, soldCount: sold, rentedCount: rented, pausedCount: paused }
  }, [pagination, listings])

  return (
    <div className="overflow-x-hidden pb-24 bg-gray-50 min-h-screen">
      {/* Header avec profil */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Bonjour, {user?.firstName || 'Utilisateur'}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              {user?.email}
            </p>
          </div>
          <Link
            to="/publish"
            className="bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 shadow-md"
          >
            <PlusCircle className="w-4 h-4" />
            Publier
          </Link>
        </div>

        {/* Liens rapides */}
        <div className="flex gap-3 mt-3 text-xs">
          <Link to={getVendorPath(user)} className="text-[#E10600] flex items-center gap-1">
            <Eye className="w-3 h-3" />
            Voir mon profil
          </Link>
          <Link to="/profile/edit" className="text-gray-500 flex items-center gap-1">
            <Edit className="w-3 h-3" />
            Modifier
          </Link>
        </div>
      </div>

      {/* Stats dashboard */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <Eye className="w-5 h-5 text-blue-500" />
              <span className="text-xs text-green-600">+12%</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalViews}</p>
            <p className="text-xs text-gray-500">Vues totales</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <MessageCircle className="w-5 h-5 text-green-500" />
              <span className="text-xs text-green-600">+5</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalMessages}</p>
            <p className="text-xs text-gray-500">Messages</p>
          </div>
        </div>

        {/* Stats annonces */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
          <div className="bg-white rounded-xl p-2 text-center">
            <ClipboardList className="w-4 h-4 mx-auto mb-1 text-blue-500" />
            <p className="text-lg font-bold text-gray-900">{totalCount}</p>
            <p className="text-[10px] text-gray-500">Total</p>
          </div>
          <div className="bg-white rounded-xl p-2 text-center">
            <CheckCircle2 className="w-4 h-4 mx-auto mb-1 text-green-500" />
            <p className="text-lg font-bold text-gray-900">{activeCount}</p>
            <p className="text-[10px] text-gray-500">Actives</p>
          </div>
          <div className="bg-white rounded-xl p-2 text-center">
            <Trophy className="w-4 h-4 mx-auto mb-1 text-yellow-500" />
            <p className="text-lg font-bold text-gray-900">{soldCount + rentedCount}</p>
            <p className="text-[10px] text-gray-500">Vendues</p>
          </div>
          <div className="bg-white rounded-xl p-2 text-center">
            <PauseCircle className="w-4 h-4 mx-auto mb-1 text-orange-500" />
            <p className="text-lg font-bold text-gray-900">{pausedCount}</p>
            <p className="text-[10px] text-gray-500">Pause</p>
          </div>
        </div>

        {/* Filtres */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-900">Mes annonces</h2>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="text-sm border-0 bg-transparent font-medium text-[#E10600] focus:ring-0"
            >
              <option value="">Toutes</option>
              <option value="ACTIVE">Actives</option>
              <option value="SOLD">Vendues</option>
              <option value="RENTED">Louées</option>
              <option value="PAUSED">En pause</option>
            </select>
          </div>
        </div>

        {/* Liste des annonces */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-4 animate-pulse">
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Car className="w-8 h-8 text-gray-400" />
            </div>
            <p className="font-medium text-gray-900 mb-1">Aucune annonce</p>
            <p className="text-sm text-gray-500 mb-4">Commencez par publier votre première annonce</p>
            <Link
              to="/publish"
              className="inline-flex items-center gap-2 bg-[#E10600] text-white px-6 py-3 rounded-xl font-medium"
            >
              <PlusCircle className="w-4 h-4" />
              Publier une annonce
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {listings.map((l) => {
              const img = l.images?.[0]
              const stInfo = STATUS[l.status] || STATUS.ACTIVE
              const StatusIcon = stInfo.icon
              const typeInfo = LISTING_TYPE_LABELS[l.listingType]

              return (
                <div key={l.id} className="bg-white rounded-xl p-3 shadow-sm relative">
                  <div className="flex gap-3">
                    {/* Image */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      {img ? (
                        <img src={img.url} alt={l.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Car className="w-8 h-8 text-gray-300" />
                        </div>
                      )}
                    </div>

                    {/* Infos */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1 gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${stInfo.color}`}>
                              <StatusIcon className="w-3 h-3" />
                              {stInfo.label}
                            </span>
                            {typeInfo && (
                              <span className={`text-[10px] ${typeInfo.color} px-2 py-0.5 rounded-full`}>
                                {typeInfo.short}
                              </span>
                            )}
                          </div>
                          <p className="font-semibold text-sm text-gray-900 truncate max-w-full">
                            {l.brand} {l.model} {l.year}
                          </p>
                          <p className="text-xs text-gray-500 truncate max-w-full">{l.title}</p>
                        </div>

                        {/* Menu actions */}
                        <div className="relative flex-shrink-0">
                          <button
                            onClick={() => setShowActions(showActions === l.id ? null : l.id)}
                            className="p-1 hover:bg-gray-100 rounded-lg"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-500" />
                          </button>
                          
                          {showActions === l.id && (
                            <div className="absolute right-0 top-6 bg-white rounded-xl shadow-lg border border-gray-200 py-1 z-10 min-w-[140px]">
                              <Link
                                to={`/listings/${l.id}`}
                                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50"
                              >
                                <Eye className="w-4 h-4" />
                                Voir
                              </Link>
                              <Link
                                to={`/listings/${l.id}/edit`}
                                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50"
                              >
                                <Edit className="w-4 h-4" />
                                Modifier
                              </Link>
                              <Link
                                to={`/listings/${l.id}/share`}
                                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50"
                              >
                                <Share2 className="w-4 h-4" />
                                Partager
                              </Link>
                              {l.status === 'ACTIVE' && (
                                <>
                                  <button
                                    onClick={() => setStatus(l.id, 'SOLD')}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-blue-600 hover:bg-gray-50"
                                  >
                                    <Trophy className="w-4 h-4" />
                                    Marquer vendue
                                  </button>
                                  <button
                                    onClick={() => setStatus(l.id, 'PAUSED')}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-yellow-600 hover:bg-gray-50"
                                  >
                                    <PauseCircle className="w-4 h-4" />
                                    Mettre en pause
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => del(l.id)}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-gray-50 border-t border-gray-100 mt-1"
                              >
                                <Trash2 className="w-4 h-4" />
                                Supprimer
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Prix et stats */}
                      <div className="flex items-center justify-between mt-2">
                        <div>
                          <p className="text-[#E10600] font-bold text-sm">
                            {formatPrice(l.price, l.currency)}
                            {l.listingType !== 'VENTE' && l.pricePeriod && (
                              <span className="text-gray-400 text-xs font-normal ml-1">
                                {getPricePeriodSuffix(l.pricePeriod)}
                              </span>
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-gray-400">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {l.views || 0}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            {l.messageCount || 0}
                          </span>
                        </div>
                      </div>

                      {/* Date */}
                      <p className="text-[10px] text-gray-400 mt-1">
                        Publiée le {new Date(l.createdAt).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}