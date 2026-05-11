// src/pages/EditListingPage.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { listingsApi } from '../api/listings'
import { useAuth } from '../context/AuthContext'
import { COUNTRIES } from '../utils/format'
import { 
  Car, Camera, X, Save, AlertCircle, ChevronLeft,
  Fuel, Gauge, Calendar, Settings, MapPin, Euro,
  FileText, Video, Tag, Info
} from 'lucide-react'

const LISTING_TYPES = [
  { value: 'VENTE', label: 'Vente', icon: '💰' },
  { value: 'LOCATION_COURTE', label: 'Location courte durée', icon: '📅' },
  { value: 'LOCATION_LONGUE', label: 'Location longue durée', icon: '📆' },
]

const FUEL_TYPES = [
  { value: 'ESSENCE', label: 'Essence', icon: '⛽' },
  { value: 'DIESEL', label: 'Diesel', icon: '🛢️' },
  { value: 'ELECTRIQUE', label: 'Électrique', icon: '⚡' },
  { value: 'HYBRIDE', label: 'Hybride', icon: '🔋' },
  { value: 'GPL', label: 'GPL', icon: '🔥' },
]

const TRANSMISSIONS = [
  { value: 'MANUELLE', label: 'Manuelle', icon: '🔄' },
  { value: 'AUTOMATIQUE', label: 'Automatique', icon: '⚙️' },
  { value: 'SEMI_AUTOMATIQUE', label: 'Semi-auto', icon: '🕹️' },
]

const CONDITIONS = [
  { value: 'NEUF', label: 'Neuf', color: 'bg-green-100 text-green-700' },
  { value: 'TRES_BON', label: 'Très bon état', color: 'bg-blue-100 text-blue-700' },
  { value: 'BON', label: 'Bon état', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'CORRECT', label: 'État correct', color: 'bg-orange-100 text-orange-700' },
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: 30 }, (_, i) => currentYear - i)

const PRICE_PERIODS = [
  { value: 'PER_DAY', label: 'Par jour' },
  { value: 'PER_WEEK', label: 'Par semaine' },
  { value: 'PER_MONTH', label: 'Par mois' },
]

export default function EditListingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [newImages, setNewImages] = useState([])
  const [newPreviews, setNewPreviews] = useState([])
  const [toDeleteIds, setToDeleteIds] = useState([])
  const [activeSection, setActiveSection] = useState('basic')

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm()
  const listingType = watch('listingType')
  const isLocation = listingType === 'LOCATION_COURTE' || listingType === 'LOCATION_LONGUE'

  useEffect(() => {
    listingsApi.getById(id)
      .then((r) => {
        const l = r.data.data
        if (l.userId !== user?.id && !user?.isAdmin) {
          navigate('/dashboard')
          return
        }
        setListing(l)
        
        // Remplir le formulaire
        const fields = [
          'title', 'description', 'price', 'currency', 'listingType',
          'brand', 'model', 'year', 'mileage', 'fuel', 'transmission',
          'condition', 'color', 'doors', 'seats', 'power',
          'city', 'country', 'videoUrl', 'status', 'pricePeriod'
        ]
        fields.forEach(field => setValue(field, l[field] || ''))
      })
      .catch(() => navigate('/dashboard'))
      .finally(() => setLoading(false))
  }, [id, user?.id, navigate, setValue])

  const handleNewImages = (e) => {
    const files = Array.from(e.target.files)
    const current = listing?.images?.filter((img) => !toDeleteIds.includes(img.id))?.length || 0
    if (current + newImages.length + files.length > 10) {
      alert('Maximum 10 photos autorisées')
      return
    }
    
    setNewImages((p) => [...p, ...files])
    files.forEach((f) => {
      const r = new FileReader()
      r.onloadend = () => setNewPreviews((p) => [...p, r.result])
      r.readAsDataURL(f)
    })
  }

  const removeNewImage = (i) => {
    setNewImages((p) => p.filter((_, idx) => idx !== i))
    setNewPreviews((p) => p.filter((_, idx) => idx !== i))
  }

  const markDelete = (imageId) => {
    setToDeleteIds((p) => [...p, imageId])
  }

  const onSubmit = async (data) => {
    setSaving(true)
    setError(null)
    
    try {
      // Mise à jour des infos
      await listingsApi.update(id, data)
      
      // Suppression des images marquées
      await Promise.all(toDeleteIds.map((imageId) => listingsApi.deleteImage(imageId)))
      
      // Ajout des nouvelles images
      if (newImages.length > 0) {
        const fd = new FormData()
        newImages.forEach((img) => fd.append('images', img))
        await listingsApi.addImages(id, fd)
      }
      
      navigate(`/listings/${id}`)
    } catch (e) {
      setError(e.response?.data?.message || 'Erreur lors de la mise à jour')
    } finally {
      setSaving(false)
    }
  }

  if (loading || !listing) {
    return (
      <div className="pb-24 bg-gray-50 min-h-screen">
        <div className="px-4 py-4 space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse"></div>
          <div className="h-40 bg-gray-200 rounded-xl animate-pulse"></div>
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 rounded-xl animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const keptImages = listing.images?.filter((img) => !toDeleteIds.includes(img.id)) || []
  const totalCount = keptImages.length + newImages.length

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-gray-900 flex-1">Modifier l'annonce</h1>
      </div>

      <div className="px-4 py-4 max-w-xl mx-auto">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Navigation sections */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {[
            { id: 'basic', label: 'Infos', icon: Info },
            { id: 'photos', label: 'Photos', icon: Camera },
            { id: 'details', label: 'Détails', icon: Car },
            { id: 'contact', label: 'Contact', icon: MapPin },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeSection === id
                  ? 'bg-[#E10600] text-white'
                  : 'bg-white border border-gray-200 text-gray-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Section Photos */}
          {activeSection === 'photos' && (
            <div className="bg-white rounded-xl p-4 border border-gray-100">
              <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#E10600]" />
                Photos ({totalCount}/10)
              </h2>
              
              <div className="grid grid-cols-3 gap-2">
                {/* Photos existantes */}
                {keptImages.map((img) => (
                  <div key={img.id} className="relative aspect-square">
                    <img
                      src={img.url}
                      alt=""
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => markDelete(img.id)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-lg"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {/* Nouvelles photos preview */}
                {newPreviews.map((src, i) => (
                  <div key={`new-${i}`} className="relative aspect-square">
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(i)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-lg"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {/* Bouton ajout */}
                {totalCount < 10 && (
                  <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#E10600] transition-colors">
                    <Camera className="w-6 h-6 text-gray-400 mb-1" />
                    <span className="text-xs text-gray-400">Ajouter</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handleNewImages}
                    />
                  </label>
                )}
              </div>

              {toDeleteIds.length > 0 && (
                <div className="mt-3 p-2 bg-yellow-50 rounded-lg text-xs text-yellow-700 flex items-center justify-between">
                  <span>{toDeleteIds.length} photo(s) seront supprimées</span>
                  <button
                    type="button"
                    onClick={() => setToDeleteIds([])}
                    className="text-yellow-800 font-medium"
                  >
                    Annuler
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Section Infos de base */}
          {activeSection === 'basic' && (
            <div className="space-y-4">
              {/* Type d'annonce */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type d'annonce
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {LISTING_TYPES.map(({ value, label, icon }) => (
                    <label
                      key={value}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                        listingType === value
                          ? 'border-[#E10600] bg-[#E10600]/5'
                          : 'border-gray-200'
                      }`}
                    >
                      <input
                        type="radio"
                        {...register('listingType')}
                        value={value}
                        className="hidden"
                      />
                      <span className="text-xl">{icon}</span>
                      <span className="text-sm font-medium">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Titre et description */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Titre de l'annonce
                  </label>
                  <input
                    {...register('title', { required: true })}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    placeholder="Ex: Toyota Corolla 2020 très bon état"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    {...register('description', { required: true })}
                    rows={4}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm resize-none"
                    placeholder="Décrivez votre véhicule en détail..."
                  />
                </div>
              </div>

              {/* Prix */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prix
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Euro className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      {...register('price', { required: true })}
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                      placeholder="0"
                    />
                  </div>
                  <select
                    {...register('currency')}
                    className="w-24 px-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                  >
                    <option value="XOF">XOF</option>
                    <option value="XAF">XAF</option>
                    <option value="GNF">GNF</option>
                    <option value="CDF">CDF</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>

                {isLocation && (
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Période
                    </label>
                    <div className="flex gap-2">
                      {PRICE_PERIODS.map(({ value, label }) => (
                        <label
                          key={value}
                          className={`flex-1 flex items-center justify-center gap-1 p-2 rounded-xl border-2 cursor-pointer text-sm ${
                            watch('pricePeriod') === value
                              ? 'border-[#E10600] bg-[#E10600]/5'
                              : 'border-gray-200'
                          }`}
                        >
                          <input
                            type="radio"
                            {...register('pricePeriod')}
                            value={value}
                            className="hidden"
                          />
                          {label}
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Section Détails véhicule */}
          {activeSection === 'details' && (
            <div className="space-y-4">
              {/* Marque, modèle, année */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <h3 className="font-medium text-gray-900 mb-3">Identité du véhicule</h3>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Marque</label>
                    <input
                      {...register('brand', { required: true })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                      placeholder="Toyota"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Modèle</label>
                    <input
                      {...register('model', { required: true })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                      placeholder="Corolla"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Année</label>
                    <select
                      {...register('year', { required: true })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                    >
                      {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Kilométrage</label>
                    <input
                      type="number"
                      {...register('mileage', { required: true })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                      placeholder="50000"
                    />
                  </div>
                </div>
              </div>

              {/* État */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  État du véhicule
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CONDITIONS.map(({ value, label }) => (
                    <label
                      key={value}
                      className={`flex items-center justify-center p-2 rounded-lg border-2 cursor-pointer text-sm ${
                        watch('condition') === value
                          ? 'border-[#E10600] bg-[#E10600]/5'
                          : 'border-gray-200'
                      }`}
                    >
                      <input
                        type="radio"
                        {...register('condition')}
                        value={value}
                        className="hidden"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </div>

              {/* Caractéristiques */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <h3 className="font-medium text-gray-900 mb-3">Caractéristiques</h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Carburant</label>
                    <div className="flex flex-wrap gap-2">
                      {FUEL_TYPES.map(({ value, label, icon }) => (
                        <label
                          key={value}
                          className={`flex items-center gap-1 px-3 py-1.5 rounded-full border cursor-pointer text-xs ${
                            watch('fuel') === value
                              ? 'border-[#E10600] bg-[#E10600]/5'
                              : 'border-gray-200'
                          }`}
                        >
                          <input
                            type="radio"
                            {...register('fuel')}
                            value={value}
                            className="hidden"
                          />
                          <span>{icon}</span>
                          {label}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Transmission</label>
                    <div className="flex flex-wrap gap-2">
                      {TRANSMISSIONS.map(({ value, label, icon }) => (
                        <label
                          key={value}
                          className={`flex items-center gap-1 px-3 py-1.5 rounded-full border cursor-pointer text-xs ${
                            watch('transmission') === value
                              ? 'border-[#E10600] bg-[#E10600]/5'
                              : 'border-gray-200'
                          }`}
                        >
                          <input
                            type="radio"
                            {...register('transmission')}
                            value={value}
                            className="hidden"
                          />
                          <span>{icon}</span>
                          {label}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Couleur</label>
                      <input
                        {...register('color')}
                        className="w-full px-2 py-1.5 border border-gray-200 rounded-lg text-xs"
                        placeholder="Rouge"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Portes</label>
                      <input
                        type="number"
                        {...register('doors')}
                        className="w-full px-2 py-1.5 border border-gray-200 rounded-lg text-xs"
                        placeholder="5"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Places</label>
                      <input
                        type="number"
                        {...register('seats')}
                        className="w-full px-2 py-1.5 border border-gray-200 rounded-lg text-xs"
                        placeholder="5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Puissance (ch)</label>
                    <input
                      {...register('power')}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                      placeholder="120 ch"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section Contact */}
          {activeSection === 'contact' && (
            <div className="space-y-4">
              {/* Localisation */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <h3 className="font-medium text-gray-900 mb-3">Localisation</h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Ville</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        {...register('city', { required: true })}
                        className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                        placeholder="Abidjan"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Pays</label>
                    <select
                      {...register('country')}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    >
                      {COUNTRIES.map(({ code, name }) => (
                        <option key={code} value={code}>{name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Vidéo */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lien vidéo (YouTube, TikTok...)
                </label>
                <div className="relative">
                  <Video className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    {...register('videoUrl')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    placeholder="https://youtube.com/..."
                  />
                </div>
              </div>

              {/* Statut */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Statut de l'annonce
                </label>
                <select
                  {...register('status')}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                >
                  <option value="ACTIVE">Active (visible)</option>
                  <option value="PAUSED">En pause (masquée)</option>
                  <option value="SOLD">Vendue</option>
                  <option value="RENTED">Louée</option>
                </select>
              </div>
            </div>
          )}

          {/* Boutons de validation */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-gray-700 font-medium"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white py-3 rounded-xl font-medium disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saving ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Enregistrer
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}