// src/pages/AdminDashboardPage.jsx
import { useEffect, useState } from 'react'
import { 
  Users, Car, MessageCircle, Eye, TrendingUp, 
  AlertCircle, CheckCircle, XCircle, Clock, Filter,
  ChevronRight, Search, Download, RefreshCw
} from 'lucide-react'
import { adminApi } from '../api/admin'
import { Link } from 'react-router-dom'

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState(null)
  const [users, setUsers] = useState([])
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  const [refreshing, setRefreshing] = useState(false)

  const fetchData = async () => {
    setRefreshing(true)
    setError(null)
    try {
      const [s, u, l] = await Promise.all([
        adminApi.getSummary(),
        adminApi.getUsers(),
        adminApi.getListings({ limit: 20 })
      ])
      setSummary(s.data.data)
      setUsers(u.data.data || [])
      setListings(l.data.data || [])
    } catch (e) {
      setError("Impossible de charger les données. Vérifie ta connexion.")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filteredUsers = users.filter(user => 
    user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const pendingListings = listings.filter(l => l.status === 'PENDING')
  const activeListings = listings.filter(l => l.status === 'ACTIVE')
  const soldListings = listings.filter(l => l.status === 'SOLD')

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header admin */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Administration</h1>
            <p className="text-xs text-gray-500">Gérez votre plateforme</p>
          </div>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="p-2 bg-gray-100 rounded-full"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Onglets navigation */}
      <div className="bg-white border-b border-gray-200 px-4">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
            { id: 'users', label: 'Utilisateurs', icon: Users },
            { id: 'listings', label: 'Annonces', icon: Car },
            { id: 'reports', label: 'Signalements', icon: AlertCircle },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`py-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === id
                  ? 'border-[#E10600] text-[#E10600]'
                  : 'border-transparent text-gray-500'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Icon className="w-4 h-4" />
                {label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mx-4 mt-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl p-3 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Contenu principal */}
      <div className="px-4 py-4">
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            {/* Stats cards */}
            {summary && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs text-gray-500">Utilisateurs</p>
                      <Users className="w-4 h-4 text-purple-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{summary.userCount}</p>
                    <p className="text-xs text-green-600 mt-1">+12 cette semaine</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs text-gray-500">Annonces</p>
                      <Car className="w-4 h-4 text-blue-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{summary.listingCount}</p>
                    <p className="text-xs text-green-600 mt-1">+8 cette semaine</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs text-gray-500">Messages</p>
                      <MessageCircle className="w-4 h-4 text-green-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{summary.messageCount}</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs text-gray-500">Vues</p>
                      <Eye className="w-4 h-4 text-orange-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{summary.totalViews}</p>
                  </div>
                </div>

                {/* Annonces en attente */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-sm mb-3 flex items-center justify-between">
                    <span>Annonces en attente de validation</span>
                    <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full">
                      {pendingListings.length}
                    </span>
                  </h3>
                  {pendingListings.length > 0 ? (
                    <div className="space-y-2">
                      {pendingListings.slice(0, 3).map(listing => (
                        <Link
                          key={listing.id}
                          to={`/admin/listings/${listing.id}`}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-sm">{listing.title}</p>
                            <p className="text-xs text-gray-500">Par {listing.user?.firstName}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </Link>
                      ))}
                      {pendingListings.length > 3 && (
                        <button className="text-xs text-[#E10600] mt-2">
                          Voir les {pendingListings.length} annonces
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-2">
                      Aucune annonce en attente
                    </p>
                  )}
                </div>

                {/* Activité récente */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-sm mb-3">Activité récente</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">Nouvel utilisateur inscrit</p>
                        <p className="text-xs text-gray-500">Il y a 5 minutes</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Car className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">Nouvelle annonce publiée</p>
                        <p className="text-xs text-gray-500">Il y a 15 minutes</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <MessageCircle className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">Nouvelle conversation</p>
                        <p className="text-xs text-gray-500">Il y a 30 minutes</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            {/* Barre de recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="search"
                placeholder="Rechercher un utilisateur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm"
              />
            </div>

            {/* Liste utilisateurs */}
            <div className="bg-white rounded-xl overflow-hidden">
              {loading ? (
                <div className="p-4 space-y-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-12 bg-gray-100 rounded-lg animate-pulse" />
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredUsers.map(user => (
                    <div key={user.id} className="p-3 flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#E10600] to-[#FF4D4D] rounded-full flex items-center justify-center text-white font-bold">
                        {user.firstName?.[0] || '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm truncate">
                            {user.firstName} {user.lastName}
                          </p>
                          {user.isVerified && (
                            <CheckCircle className="w-3 h-3 text-green-500" />
                          )}
                          {user.isAdmin && (
                            <span className="bg-purple-100 text-purple-700 text-[10px] px-1.5 py-0.5 rounded-full">
                              Admin
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{user.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded">
                            {user._count?.listings || 0} annonces
                          </span>
                          <span className="text-[10px] text-gray-400">
                            Inscrit le {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* LISTINGS TAB */}
        {activeTab === 'listings' && (
          <div className="space-y-4">
            {/* Statistiques annonces */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-gray-900">{listings.length}</p>
                <p className="text-xs text-gray-500">Total</p>
              </div>
              <div className="bg-white rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-green-600">{activeListings.length}</p>
                <p className="text-xs text-gray-500">Actives</p>
              </div>
              <div className="bg-white rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-yellow-600">{pendingListings.length}</p>
                <p className="text-xs text-gray-500">En attente</p>
              </div>
            </div>

            {/* Liste des annonces */}
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="divide-y divide-gray-100">
                {listings.slice(0, 10).map(listing => (
                  <div key={listing.id} className="p-3">
                    <div className="flex gap-3">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-sm">{listing.title}</p>
                            <p className="text-xs text-gray-500">{listing.brand} {listing.model}</p>
                          </div>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                            listing.status === 'ACTIVE' ? 'bg-green-100 text-green-700' :
                            listing.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {listing.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-[#E10600]">
                            {listing.price?.toLocaleString()} FCFA
                          </span>
                          <span className="text-[10px] text-gray-400">
                            {listing.views} vues
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}