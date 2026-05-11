// src/components/listings/FiltersPanel.jsx
import { useState, useEffect } from 'react'
import { listingsApi } from '../../api/listings'
import { COUNTRIES } from '../../utils/format'
import { 
  X, SlidersHorizontal, Search, MapPin, 
  Settings, Calendar, DollarSign, Car, Gauge, Filter, 
  Zap, Battery, Repeat, Clock, 
  Fuel as FuelIcon, Thermometer, Sun, Wind,
  ChevronDown, ChevronUp
} from 'lucide-react'

const FUEL_TYPES = [
  { value: 'ESSENCE', label: 'Essence', icon: FuelIcon },
  { value: 'DIESEL', label: 'Diesel', icon: FuelIcon },
  { value: 'ELECTRIQUE', label: 'Électrique', icon: Zap },
  { value: 'HYBRIDE', label: 'Hybride', icon: Battery },
  { value: 'GPL', label: 'GPL', icon: Thermometer }
]

const TRANSMISSION_TYPES = [
  { value: 'MANUELLE', label: 'Manuelle', icon: Repeat },
  { value: 'AUTOMATIQUE', label: 'Automatique', icon: Settings },
  { value: 'SEMI_AUTOMATIQUE', label: 'Semi-auto', icon: Settings }
]

const LISTING_TYPES = [
  { value: 'VENTE', label: 'Vente', icon: DollarSign, color: 'bg-emerald-500' },
  { value: 'LOCATION_COURTE', label: 'Location courte', icon: Calendar, color: 'bg-blue-500' },
  { value: 'LOCATION_LONGUE', label: 'Location longue', icon: Clock, color: 'bg-purple-500' }
]

const CONDITIONS = [
  { value: 'NEUF', label: 'Neuf', color: 'bg-green-500' },
  { value: 'TRES_BON', label: 'Très bon état', color: 'bg-blue-500' },
  { value: 'BON', label: 'Bon état', color: 'bg-yellow-500' },
  { value: 'CORRECT', label: 'État correct', color: 'bg-orange-500' }
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: 30 }, (_, i) => currentYear - i)

export default function FiltersPanel({ filters, onChange, onClose, totalResults = 0 }) {
  const [brands, setBrands] = useState([])
  const [expandedSections, setExpandedSections] = useState({
    type: true,
    location: true,
    price: true,
    brand: true,
    year: true,
    features: false
  })

  useEffect(() => {
    listingsApi.getBrands().then((r) => setBrands(r.data.data)).catch(() => {})
  }, [])

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const set = (key, val) => {
    const newFilters = { ...filters, [key]: val, page: 1 }
    // Nettoie les valeurs vides
    if (val === '' || val === null || val === undefined) {
      delete newFilters[key]
    }
    onChange(newFilters)
  }

  const reset = () => {
    onChange({ page: 1, limit: 12 })
  }

  const activeFiltersCount = Object.keys(filters).filter(key => 
    filters[key] && !['page', 'limit', 'sort'].includes(key)
  ).length

  // Fonction helper pour rendre l'icône
  const renderIcon = (Icon, className = "w-4 h-4") => {
    if (!Icon) return null
    return <Icon className={className} />
  }

  return (
    <div className="bg-white h-full flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#E10600]" />
            <h3 className="font-semibold text-gray-900">Filtres</h3>
            {activeFiltersCount > 0 && (
              <span className="bg-[#E10600] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {activeFiltersCount > 0 && (
              <button 
                onClick={reset} 
                className="text-sm text-[#E10600] hover:text-[#C00500] font-medium flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                Réinitialiser
              </button>
            )}
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Barre de recherche */}
        <div className="mt-3 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="search"
            placeholder="Rechercher une marque, modèle..."
            value={filters.keyword || ''}
            onChange={(e) => set('keyword', e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
          />
        </div>
      </div>

      {/* Content scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Type d'annonce */}
        <FilterSection 
          title="Type d'annonce" 
          icon={renderIcon(Car)}
          expanded={expandedSections.type}
          onToggle={() => toggleSection('type')}
        >
          <div className="grid grid-cols-2 gap-2">
            {LISTING_TYPES.map(({ value, label, icon, color }) => (
              <button
                key={value}
                onClick={() => set('listingType', filters.listingType === value ? '' : value)}
                className={`
                  relative p-3 rounded-xl border-2 transition-all text-left
                  ${filters.listingType === value
                    ? 'border-[#E10600] bg-[#E10600]/5'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center text-white mb-1`}>
                  {renderIcon(icon, "w-4 h-4")}
                </div>
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Localisation */}
        <FilterSection 
          title="Localisation" 
          icon={renderIcon(MapPin)}
          expanded={expandedSections.location}
          onToggle={() => toggleSection('location')}
        >
          <div className="space-y-3">
            <select 
              value={filters.country || ''} 
              onChange={(e) => set('country', e.target.value)} 
              className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600]"
            >
              <option value="">Tous les pays</option>
              {COUNTRIES.map(({ code, name }) => (
                <option key={code} value={code}>{name}</option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Ville (ex: Dakar, Abidjan...)"
              value={filters.city || ''}
              onChange={(e) => set('city', e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600]"
            />
          </div>
        </FilterSection>

        {/* Prix */}
        <FilterSection 
          title="Budget" 
          icon={renderIcon(DollarSign)}
          expanded={expandedSections.price}
          onToggle={() => toggleSection('price')}
        >
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.priceMin || ''}
                onChange={(e) => set('priceMin', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600]"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.priceMax || ''}
                onChange={(e) => set('priceMax', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600]"
              />
            </div>
          </div>
        </FilterSection>

        {/* Marque */}
        <FilterSection 
          title="Marque" 
          icon={renderIcon(Car)}
          expanded={expandedSections.brand}
          onToggle={() => toggleSection('brand')}
        >
          <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1">
            <button
              onClick={() => set('brand', '')}
              className={`p-2 text-xs rounded-lg border transition-all ${
                !filters.brand 
                  ? 'border-[#E10600] bg-[#E10600]/5 text-[#E10600]' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              Toutes
            </button>
            {brands.map(({ brand }) => (
              <button
                key={brand}
                onClick={() => set('brand', brand)}
                className={`p-2 text-xs rounded-lg border transition-all ${
                  filters.brand === brand 
                    ? 'border-[#E10600] bg-[#E10600]/5 text-[#E10600]' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Année */}
        <FilterSection 
          title="Année" 
          icon={renderIcon(Calendar)}
          expanded={expandedSections.year}
          onToggle={() => toggleSection('year')}
        >
          <div className="grid grid-cols-2 gap-2">
            <select 
              value={filters.yearMin || ''} 
              onChange={(e) => set('yearMin', e.target.value)} 
              className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600]"
            >
              <option value="">De</option>
              {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <select 
              value={filters.yearMax || ''} 
              onChange={(e) => set('yearMax', e.target.value)} 
              className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600]"
            >
              <option value="">À</option>
              {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </FilterSection>

        {/* Caractéristiques */}
        <FilterSection 
          title="Caractéristiques" 
          icon={renderIcon(Settings)}
          expanded={expandedSections.features}
          onToggle={() => toggleSection('features')}
        >
          <div className="space-y-4">
            {/* Carburant */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2">Carburant</label>
              <div className="flex flex-wrap gap-2">
                {FUEL_TYPES.map(({ value, label, icon }) => (
                  <button
                    key={value}
                    onClick={() => set('fuel', filters.fuel === value ? '' : value)}
                    className={`
                      flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border transition-all
                      ${filters.fuel === value
                        ? 'bg-[#E10600] text-white border-[#E10600]'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    {renderIcon(icon, "w-3 h-3")}
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Transmission */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2">Transmission</label>
              <div className="flex flex-wrap gap-2">
                {TRANSMISSION_TYPES.map(({ value, label, icon }) => (
                  <button
                    key={value}
                    onClick={() => set('transmission', filters.transmission === value ? '' : value)}
                    className={`
                      flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border transition-all
                      ${filters.transmission === value
                        ? 'bg-[#E10600] text-white border-[#E10600]'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    {renderIcon(icon, "w-3 h-3")}
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* État */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2">État</label>
              <div className="flex flex-wrap gap-2">
                {CONDITIONS.map(({ value, label, color }) => (
                  <button
                    key={value}
                    onClick={() => set('condition', filters.condition === value ? '' : value)}
                    className={`
                      flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border transition-all
                      ${filters.condition === value
                        ? 'bg-[#E10600] text-white border-[#E10600]'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <span className={`w-2 h-2 rounded-full ${color}`} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </FilterSection>
      </div>

      {/* Footer avec bouton d'action */}
      {onClose && (
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
          <button 
            onClick={onClose} 
            className="w-full bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white py-3.5 rounded-xl font-medium hover:shadow-lg hover:shadow-[#E10600]/25 transition-all flex items-center justify-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Voir {totalResults > 0 ? `${totalResults} véhicules` : 'les résultats'}
          </button>
        </div>
      )}
    </div>
  )
}

// Composant pour les sections repliables
const FilterSection = ({ title, icon, children, expanded, onToggle }) => (
  <div className="border border-gray-100 rounded-xl overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
    >
      <div className="flex items-center gap-2">
        <span className="text-[#E10600]">{icon}</span>
        <span className="font-medium text-sm">{title}</span>
      </div>
      <span className="text-gray-400">
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </span>
    </button>
    {expanded && (
      <div className="p-3 bg-white">
        {children}
      </div>
    )}
  </div>
)