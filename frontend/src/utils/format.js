// src/utils/format.js
// Utilitaires de formatage pour le marché africain

// Pays supportés avec devise et indicatif
export const COUNTRIES = [
  { code: 'CI', name: "Côte d'Ivoire",   currency: 'XOF', dial: '+225', flag: '🇨🇮' },
  { code: 'SN', name: 'Sénégal',          currency: 'XOF', dial: '+221', flag: '🇸🇳' },
  { code: 'CM', name: 'Cameroun',         currency: 'XAF', dial: '+237', flag: '🇨🇲' },
  { code: 'ML', name: 'Mali',             currency: 'XOF', dial: '+223', flag: '🇲🇱' },
  { code: 'BF', name: 'Burkina Faso',     currency: 'XOF', dial: '+226', flag: '🇧🇫' },
  { code: 'GN', name: 'Guinée',           currency: 'GNF', dial: '+224', flag: '🇬🇳' },
  { code: 'BJ', name: 'Bénin',            currency: 'XOF', dial: '+229', flag: '🇧🇯' },
  { code: 'TG', name: 'Togo',             currency: 'XOF', dial: '+228', flag: '🇹🇬' },
  { code: 'MR', name: 'Mauritanie',       currency: 'MRU', dial: '+222', flag: '🇲🇷' },
  { code: 'GA', name: 'Gabon',            currency: 'XAF', dial: '+241', flag: '🇬🇦' },
  { code: 'CG', name: 'Congo',            currency: 'XAF', dial: '+242', flag: '🇨🇬' },
  { code: 'CD', name: 'RD Congo',         currency: 'CDF', dial: '+243', flag: '🇨🇩' },
]

export const getCurrency = (countryCode) =>
  COUNTRIES.find((c) => c.code === countryCode)?.currency || 'XAF'

export const getCountry = (code) =>
  COUNTRIES.find((c) => c.code === code)

// Formater un prix avec la devise locale
export const formatPrice = (price, currency = 'XAF') => {
  const num = parseFloat(price)
  if (isNaN(num)) return '—'

  // XOF et XAF n'ont pas de centimes — arrondi à l'entier
  const formatted = new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 0,
  }).format(num)

  return `${formatted} ${currency}`
}

// Formater le kilométrage
export const formatMileage = (km) =>
  `${new Intl.NumberFormat('fr-FR').format(km)} km`

// Label type d'annonce
export const LISTING_TYPE_LABELS = {
  VENTE:           { label: 'Vente',          short: 'Vente',    color: 'badge-vente' },
  LOCATION_COURTE: { label: 'Location courte durée', short: 'Loc. courte', color: 'badge-location' },
  LOCATION_LONGUE: { label: 'Location longue durée', short: 'Loc. longue', color: 'badge-location' },
}

// Période tarifaire pour les locations
export const PRICE_PERIOD_LABELS = {
  PER_DAY:   { label: 'Par jour',   short: '/ jour' },
  PER_WEEK:  { label: 'Par semaine', short: '/ semaine' },
  PER_MONTH: { label: 'Par mois',   short: '/ mois' },
}

export const getPricePeriodSuffix = (pricePeriod) =>
  PRICE_PERIOD_LABELS[pricePeriod]?.short || ''

export const CONDITION_LABELS = {
  NEUF:     { label: 'Neuf',         color: 'badge-neuf' },
  TRES_BON: { label: 'Très bon état', color: 'bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-0.5 rounded-full' },
  BON:      { label: 'Bon état',     color: 'bg-yellow-500/20 text-yellow-400 text-xs font-semibold px-2 py-0.5 rounded-full' },
  CORRECT:  { label: 'État correct', color: 'bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-0.5 rounded-full' },
  PIECES:   { label: 'Pour pièces',  color: 'bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-0.5 rounded-full' },
}

// Générer un lien WhatsApp avec message pré-rempli
export const buildWhatsAppLink = (phone, listingTitle, listingUrl) => {
  const clean = phone.replace(/\s+/g, '').replace(/^00/, '+')
  const msg = encodeURIComponent(
    `Bonjour, je suis intéressé(e) par votre annonce "${listingTitle}". ${listingUrl}`
  )
  return `https://wa.me/${clean}?text=${msg}`
}

// Générer un lien Messenger
export const buildMessengerLink = (messengerHandle) => {
  if (!messengerHandle) return null
  if (messengerHandle.startsWith('http')) return messengerHandle
  return `https://m.me/${messengerHandle}`
}

// Formater un numéro de téléphone en +XXX XX XX XX XX
export const formatPhoneNumber = (phone) => {
  if (!phone) return ''
  const digits = phone.replace(/\D/g, '')
  if (digits.length <= 3) return phone
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`
  if (digits.length <= 8) return `${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5)}`
  if (digits.length <= 10) return `${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`
  return `${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7, 9)} ${digits.slice(9)}`
}

// Retourne le chemin public d'un vendeur (slug ou id)
export const getVendorPath = (user) => user ? `/vendeur/${user.slug || user.id}` : '/'