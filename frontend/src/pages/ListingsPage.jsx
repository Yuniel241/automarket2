// src/pages/ListingsPage.jsx
import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { listingsApi } from '../api/listings'
import ListingCard from '../components/listings/ListingCard'
import FiltersPanel from '../components/listings/FiltersPanel'
import { 
  SlidersHorizontal, Grid3x3, LayoutList, ChevronLeft, ChevronRight,
  ArrowUpDown, X, Search
} from 'lucide-react'

export default function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [listings, setListings] = useState([])
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState('grid') // 'grid' ou 'list'
  const [sortBy, setSortBy] = useState('createdAt_desc')
  const [showSortMenu, setShowSortMenu] = useState(false)

  const [filters, setFilters] = useState(() => {
    const p = {}
    searchParams.forEach((v, k) => { p[k] = v })
    return { page: 1, limit: 12, ...p }
  })

  const fetchListings = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const clean = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '' && v != null)
      )
      
      // Ajouter le tri
      const [sortField, sortOrder] = sortBy.split('_')
      clean.sortBy = sortField
      clean.sortOrder = sortOrder
      
      const res = await listingsApi.getAll(clean)
      setListings(res.data.data)
      setPagination(res.data.pagination)
      setSearchParams(clean)
    } catch {
      setError('Impossible de charger les annonces. Vérifiez votre connexion.')
    } finally {
      setLoading(false)
    }
  }, [filters, sortBy])

  useEffect(() => { fetchListings() }, [fetchListings])

  const activeFiltersCount = Object.entries(filters).filter(
    ([k, v]) => !['page', 'limit', 'sortBy', 'sortOrder'].includes(k) && v !== '' && v != null
  ).length

  const sortOptions = [
    { value: 'createdAt_desc', label: 'Plus récentes' },
    { value: 'createdAt_asc', label: 'Plus anciennes' },
    { value: 'price_asc', label: 'Prix croissant' },
    { value: 'price_desc', label: 'Prix décroissant' },
    { value: 'year_desc', label: 'Année (récente)' },
    { value: 'year_asc', label: 'Année (ancienne)' },
    { value: 'mileage_asc', label: 'Kilométrage (bas)' },
  ]

  return (
    <div className=" pb-24 bg-gray-50 min-h-screen">
      {/* Header sticky avec filtres */}


      <div className="px-4 py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-2">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Annonces</h1>
            <p className="text-sm text-gray-500">Trouvez votre prochaine voiture.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 text-sm font-medium bg-white hover:bg-gray-50"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtres
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white text-sm px-3 py-2"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[280px_1fr]">
          <div className="hidden md:block">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden h-full">
              <FiltersPanel
                filters={filters}
                onChange={(f) => setFilters(f)}
                totalResults={pagination?.total}
              />
            </div>
          </div>
          <div>
            {/* Loading */}
        {loading && (
          <div className={`grid ${viewMode === 'grid' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'} gap-3`}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-3 animate-pulse">
                <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-2" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <X className="w-8 h-8 text-red-500" />
            </div>
            <p className="text-gray-900 font-medium mb-1">Oups ! Une erreur est survenue</p>
            <p className="text-sm text-gray-500 mb-4">{error}</p>
            <button
              onClick={fetchListings}
              className="bg-[#E10600] text-white px-6 py-2 rounded-xl text-sm"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* No results */}
        {!loading && !error && listings.length === 0 && (
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-900 font-medium mb-1">Aucune annonce trouvée</p>
            <p className="text-sm text-gray-500 mb-4">Essayez de modifier vos filtres</p>
            <button
              onClick={() => setFilters({ page: 1, limit: 12 })}
              className="bg-gray-100 text-gray-700 px-6 py-2 rounded-xl text-sm"
            >
              Effacer les filtres
            </button>
          </div>
        )}

        {/* Results */}
        {!loading && !error && listings.length > 0 && (
          <>
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'} gap-3`}>
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} featured={listing.featured} />
              ))}
            </div>

            {/* Pagination */}
            {pagination?.pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <button
                  onClick={() => setFilters({ ...filters, page: pagination.page - 1 })}
                  disabled={pagination.page === 1}
                  className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center disabled:opacity-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                <div className="flex gap-1">
                  {[...Array(Math.min(pagination.pages, 5))].map((_, i) => {
                    let pageNum
                    if (pagination.pages <= 5) {
                      pageNum = i + 1
                    } else if (pagination.page <= 3) {
                      pageNum = i + 1
                    } else if (pagination.page >= pagination.pages - 2) {
                      pageNum = pagination.pages - 4 + i
                    } else {
                      pageNum = pagination.page - 2 + i
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setFilters({ ...filters, page: pageNum })}
                        className={`w-10 h-10 rounded-xl text-sm font-medium ${
                          pagination.page === pageNum
                            ? 'bg-[#E10600] text-white'
                            : 'border border-gray-200 text-gray-700'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  })}
                </div>

                <button
                  onClick={() => setFilters({ ...filters, page: pagination.page + 1 })}
                  disabled={pagination.page === pagination.pages}
                  className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center disabled:opacity-50"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}          </div>
        </div>      </div>

      {/* Drawer filtres mobile */}
      {showFilters && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div className="relative ml-auto w-[85vw] max-w-sm bg-white h-full overflow-hidden shadow-xl">
            <FiltersPanel
              filters={filters}
              onChange={(f) => {
                setFilters(f)
                setShowFilters(false)
              }}
              onClose={() => setShowFilters(false)}
              totalResults={pagination?.total}
            />
          </div>
        </div>
      )}
    </div>
  )
}