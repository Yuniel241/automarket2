// src/pages/PublishPage.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { listingsApi } from '../api/listings'
import { COUNTRIES } from '../utils/format'
import { 
  Camera, X, ChevronLeft, ChevronRight, CheckCircle,
  Car, Fuel, Gauge, Settings, Calendar, MapPin,
  Euro, FileText, Video, AlertCircle, Info
} from 'lucide-react'

const LISTING_TYPES = [
  { value: 'VENTE', label: 'Vente', icon: '💰', description: 'Vendez votre véhicule' },
  { value: 'LOCATION_COURTE', label: 'Location courte durée', icon: '📅', description: 'Louez pour quelques jours' },
  { value: 'LOCATION_LONGUE', label: 'Location longue durée', icon: '📆', description: 'Location au mois ou à l\'année' },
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

export default function PublishPage() {
  const navigate = useNavigate()
  const [images, setImages] = useState([])
  const [previews, setPreviews] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [step, setStep] = useState(1)

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      listingType: 'VENTE',
      pricePeriod: 'PER_DAY',
      fuel: 'ESSENCE',
      transmission: 'MANUELLE',
      condition: 'BON',
      year: currentYear,
      city: 'Libreville',
      country: 'GA',
    }
  })

  const listingType = watch('listingType')
  const isLocation = listingType === 'LOCATION_COURTE' || listingType === 'LOCATION_LONGUE'

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files)
    if (files.length + images.length > 10) {
      alert('Maximum 10 photos autorisées')
      return
    }
    
    // Vérifier la taille des fichiers
    const validFiles = files.filter(file => {
      if (file.size > 8 * 1024 * 1024) {
        alert(`Le fichier ${file.name} dépasse 8 Mo`)
        return false
      }
      return true
    })

    setImages((p) => [...p, ...validFiles])
    validFiles.forEach((f) => {
      const r = new FileReader()
      r.onloadend = () => setPreviews((p) => [...p, r.result])
      r.readAsDataURL(f)
    })
  }

  const removeImage = (i) => {
    setImages((p) => p.filter((_, idx) => idx !== i))
    setPreviews((p) => p.filter((_, idx) => idx !== i))
  }

  const onSubmit = async (data) => {
    if (images.length === 0) {
      setError('Ajoutez au moins une photo')
      setStep(1)
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      const fd = new FormData()
      Object.entries(data).forEach(([k, v]) => {
        if (v !== undefined && v !== '') fd.append(k, v)
      })
      images.forEach((img) => fd.append('images', img))
      
      const res = await listingsApi.create(fd)
      navigate(`/listings/${res.data.data.id}`)
    } catch (e) {
      setError(e.response?.data?.message || 'Erreur lors de la publication')
      setStep(1)
    } finally {
      setLoading(false)
    }
  }

  const STEPS = [
    { number: 1, label: 'Photos', icon: Camera },
    { number: 2, label: 'Véhicule', icon: Car },
    { number: 3, label: 'Annonce', icon: FileText },
  ]

  const canProceed = () => {
    if (step === 1) return images.length > 0
    if (step === 2) {
      const values = watch(['brand', 'model', 'year', 'mileage'])
      return values.every(v => v && v !== '')
    }
    if (step === 3) {
      const values = watch(['title', 'description', 'price', 'city'])
      return values.every(v => v && v !== '')
    }
    return true
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 z-10 flex items-center gap-3">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-1">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-gray-900 flex-1">Publier une annonce</h1>
      </div>

      {/* Progress steps */}
      <div className="bg-white px-4 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          {STEPS.map((s, i) => (
            <div key={s.number} className="flex-1 flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${
                step > s.number
                  ? 'bg-green-500 text-white'
                  : step === s.number
                  ? 'bg-[#E10600] text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {step > s.number ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <s.icon className="w-4 h-4" />
                )}
              </div>
              <span className={`text-[10px] ${
                step === s.number ? 'text-[#E10600] font-medium' : 'text-gray-400'
              }`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 max-w-xl mx-auto">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-4 mb-4 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* ÉTAPE 1 — Photos */}
          {step === 1 && (
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <h2 className="font-semibold text-gray-900 mb-1">Photos du véhicule</h2>
              <p className="text-xs text-gray-500 mb-4">
                Ajoutez jusqu'à 10 photos. La première sera la photo principale.
              </p>

              <div className="grid grid-cols-3 gap-2 mb-3">
                {previews.map((src, i) => (
                  <div key={i} className="relative aspect-square">
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover rounded-lg"
                    />
                    {i === 0 && (
                      <span className="absolute top-1 left-1 bg-[#E10600] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                        Principale
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 bg-black/60 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {images.length < 10 && (
                  <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#E10600] transition-colors">
                    <Camera className="w-6 h-6 text-gray-400 mb-1" />
                    <span className="text-xs text-gray-400">Ajouter</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      className="hidden"
                      onChange={handleImageChange}
                    />
                  </label>
                )}
              </div>

              <p className="text-xs text-gray-400">
                {images.length}/10 photos • JPG, PNG, WebP • Max 8 Mo/photo
              </p>

              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={!canProceed()}
                className="w-full bg-[#E10600] text-white py-3 rounded-xl font-medium mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Continuer
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ÉTAPE 2 — Véhicule */}
          {step === 2 && (
            <div className="bg-white rounded-xl p-4 border border-gray-200 space-y-4">
              <h2 className="font-semibold text-gray-900">Informations du véhicule</h2>

              {/* Marque et Modèle */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Marque <span className="text-[#E10600]">*</span>
                  </label>
                  <input
                    {...register('brand', { required: true })}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#E10600]"
                    placeholder="Toyota"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Modèle <span className="text-[#E10600]">*</span>
                  </label>
                  <input
                    {...register('model', { required: true })}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#E10600]"
                    placeholder="Corolla"
                  />
                </div>
              </div>

              {/* Année et Kilométrage */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Année <span className="text-[#E10600]">*</span>
                  </label>
                  <select
                    {...register('year', { required: true })}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#E10600]"
                  >
                    {YEARS.map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Kilométrage <span className="text-[#E10600]">*</span>
                  </label>
                  <input
                    type="number"
                    {...register('mileage', { required: true, min: 0 })}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#E10600]"
                    placeholder="50000"
                  />
                </div>
              </div>

              {/* État */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  État <span className="text-[#E10600]">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CONDITIONS.map(({ value, label }) => (
                    <label
                      key={value}
                      className={`flex items-center justify-center p-2.5 rounded-lg border-2 cursor-pointer text-sm ${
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

              {/* Carburant */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Carburant <span className="text-[#E10600]">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {FUEL_TYPES.map(({ value, label, icon }) => (
                    <label
                      key={value}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border cursor-pointer text-xs ${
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

              {/* Transmission */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Transmission <span className="text-[#E10600]">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {TRANSMISSIONS.map(({ value, label, icon }) => (
                    <label
                      key={value}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border cursor-pointer text-xs ${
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

              {/* Options supplémentaires */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Couleur
                  </label>
                  <input
                    {...register('color')}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                    placeholder="Noir"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Places
                  </label>
                  <input
                    type="number"
                    {...register('seats')}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                    placeholder="5"
                  />
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-gray-700 font-medium"
                >
                  Retour
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  disabled={!canProceed()}
                  className="flex-1 bg-[#E10600] text-white py-3 rounded-xl font-medium disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  Continuer
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ÉTAPE 3 — Annonce */}
          {step === 3 && (
            <div className="bg-white rounded-xl p-4 border border-gray-200 space-y-4">
              <h2 className="font-semibold text-gray-900">Détails de l'annonce</h2>

              {/* Type d'annonce */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Type d'annonce <span className="text-[#E10600]">*</span>
                </label>
                <div className="space-y-2">
                  {LISTING_TYPES.map(({ value, label, icon, description }) => (
                    <label
                      key={value}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                        watch('listingType') === value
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
                      <div>
                        <p className="font-medium text-sm">{label}</p>
                        <p className="text-xs text-gray-500">{description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Titre */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Titre de l'annonce <span className="text-[#E10600]">*</span>
                </label>
                <input
                  {...register('title', { required: true, minLength: 10 })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                  placeholder="Ex: Toyota Corolla 2020 - Très bon état"
                />
                {errors.title && (
                  <p className="text-red-500 text-xs mt-1">Minimum 10 caractères</p>
                )}
              </div>

              {/* Prix */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Prix <span className="text-[#E10600]">*</span>
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Euro className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      {...register('price', { required: true, min: 0 })}
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                      placeholder={isLocation ? "15000" : "3500000"}
                    />
                  </div>
                  <select
                    {...register('currency')}
                    className="w-24 px-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                  >
                    <option value="XOF">XOF</option>
                    <option value="XAF">XAF</option>
                    <option value="GNF">GNF</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>

                {isLocation && (
                  <div className="mt-3">
                    <label className="block text-xs font-medium text-gray-600 mb-2">
                      Période
                    </label>
                    <div className="flex gap-2">
                      {PRICE_PERIODS.map(({ value, label }) => (
                        <label
                          key={value}
                          className={`flex-1 flex items-center justify-center p-2 rounded-lg border-2 cursor-pointer text-xs ${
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

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Description <span className="text-[#E10600]">*</span>
                </label>
                <textarea
                  {...register('description', { required: true, minLength: 20 })}
                  rows={4}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm resize-none"
                  placeholder="Décrivez l'état, les équipements, l'historique du véhicule..."
                />
                {errors.description && (
                  <p className="text-red-500 text-xs mt-1">Minimum 20 caractères</p>
                )}
              </div>

              {/* Localisation */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Ville <span className="text-[#E10600]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      {...register('city', { required: true })}
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                      placeholder="Abidjan"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Pays
                  </label>
                  <select
                    {...register('country')}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                  >
                    {COUNTRIES.map(({ code, name }) => (
                      <option key={code} value={code}>{name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Lien vidéo */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Lien vidéo (optionnel)
                </label>
                <div className="relative">
                  <Video className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    {...register('videoUrl')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                    placeholder="https://youtube.com/..."
                  />
                </div>
              </div>

              {/* Boutons finaux */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-gray-700 font-medium"
                >
                  Retour
                </button>
                <button
                  type="submit"
                  disabled={loading || !canProceed()}
                  className="flex-1 bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white py-3 rounded-xl font-medium disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    'Publier'
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Info de sécurité */}
        {step === 3 && (
          <div className="mt-4 p-3 bg-blue-50 rounded-xl text-xs text-blue-700 flex items-start gap-2">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <p>
              Votre annonce sera visible par tous les utilisateurs après publication.
              Vous pourrez la modifier ou la supprimer à tout moment depuis votre tableau de bord.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}