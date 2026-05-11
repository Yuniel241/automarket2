// src/components/vendor/ContactButtons.jsx
import { useState } from 'react'
import { Phone, MessageCircle, Mail, Send, Copy, CheckCircle, AlertCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { messagesApi } from '../../api/users'
import { buildWhatsAppLink, buildMessengerLink, formatPhoneNumber } from '../../utils/format'

export default function ContactButtons({ vendor, listing }) {
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [loadingMsg, setLoadingMsg] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showAllPhones, setShowAllPhones] = useState(false)

  const pageUrl = window.location.href
  const listingTitle = listing?.title || `${listing?.brand} ${listing?.model} ${listing?.year}`

  // Gère plusieurs numéros de téléphone (séparés par des virgules)
  const phones = vendor.phone?.split(',').map(p => p.trim()).filter(p => p) || []
  const primaryPhone = phones[0] || ''
  const hasMultiplePhones = phones.length > 1

  const handleInternalMessage = async () => {
    if (!isAuthenticated) {
      return navigate('/login', { state: { from: window.location.pathname } })
    }
    setLoadingMsg(true)
    try {
      const res = await messagesApi.getOrCreate({
        recipientId: vendor.id,
        listingId: listing?.id,
      })
      navigate(`/messages/${res.data.data.id}`)
    } catch (e) {
      alert('Impossible d\'ouvrir la messagerie. Veuillez réessayer.')
    } finally {
      setLoadingMsg(false)
    }
  }

  const copyPhoneNumber = (phone) => {
    navigator.clipboard.writeText(phone)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getWhatsAppMessage = () => {
    const message = `Bonjour, je suis intéressé(e) par votre annonce : ${listingTitle} (${pageUrl})`
    return encodeURIComponent(message)
  }

  return (
    <div className="space-y-3">
      {/* En-tête avec infos vendeur */}
      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-2">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E10600] to-[#FF4D4D] flex items-center justify-center text-white font-bold text-lg">
          {vendor.avatar ? (
            <img src={vendor.avatar} alt={vendor.firstName} className="w-full h-full object-cover rounded-full" />
          ) : (
            vendor.firstName?.[0]?.toUpperCase() || 'V'
          )}
        </div>
        <div>
          <p className="font-medium text-gray-900">{vendor.firstName || 'Vendeur'}</p>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${vendor.isOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
            {vendor.isOnline ? 'En ligne' : 'Hors ligne'}
          </p>
        </div>
      </div>

      {/* WhatsApp — Canal N°1 en Afrique */}
      {vendor.whatsapp && (
        <a
          href={`https://wa.me/${vendor.whatsapp.replace(/\D/g, '')}?text=${getWhatsAppMessage()}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 w-full p-4 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-semibold">WhatsApp</p>
              <p className="text-xs text-white/80">Réponse rapide garantie</p>
            </div>
          </div>
          <Send className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        </a>
      )}

      {/* Téléphone(s) */}
      {phones.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="divide-y divide-gray-100">
            {/* Affiche le premier téléphone */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E10600]/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#E10600]" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{formatPhoneNumber(primaryPhone)}</p>
                  <p className="text-xs text-gray-500">Appel direct</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${primaryPhone}`}
                  className="w-10 h-10 bg-[#E10600] text-white rounded-lg flex items-center justify-center hover:bg-[#C00500] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <button
                  onClick={() => copyPhoneNumber(primaryPhone)}
                  className="w-10 h-10 bg-gray-100 text-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors relative"
                >
                  {copied ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Affiche les autres numéros si déplié */}
            {hasMultiplePhones && showAllPhones && phones.slice(1).map((phone, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                    <Phone className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-sm">{formatPhoneNumber(phone)}</span>
                </div>
                <a
                  href={`tel:${phone}`}
                  className="w-8 h-8 bg-gray-200 text-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <Phone className="w-3 h-3" />
                </a>
              </div>
            ))}

            {/* Bouton pour voir plus de numéros */}
            {hasMultiplePhones && (
              <button
                onClick={() => setShowAllPhones(!showAllPhones)}
                className="w-full p-3 text-xs text-[#E10600] font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
              >
                {showAllPhones ? 'Voir moins' : `+${phones.length - 1} autre(s) numéro(s)`}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Messenger */}
      {vendor.messenger && (
        <a
          href={buildMessengerLink(vendor.messenger)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 w-full p-4 bg-[#0084FF] hover:bg-[#0070dd] text-white rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-semibold">Messenger</p>
              <p className="text-xs text-white/80">Discutez instantanément</p>
            </div>
          </div>
          <Send className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        </a>
      )}

      {/* Messagerie interne */}
      <button
        onClick={handleInternalMessage}
        disabled={loadingMsg}
        className="flex items-center justify-between gap-2 w-full p-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
            <Mail className="w-5 h-5" />
          </div>
          <div className="text-left">
            <p className="font-semibold">Message privé</p>
            <p className="text-xs text-gray-500">Sur Ask_Cars</p>
          </div>
        </div>
        {loadingMsg ? (
          <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
        ) : (
          <span className="text-sm font-medium">Envoyer</span>
        )}
      </button>

      {/* Note de sécurité */}
      <div className="flex items-start gap-2 p-3 bg-yellow-50 rounded-xl text-xs text-yellow-700 mt-4">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <p>
          <strong>Conseil de sécurité :</strong> Ne versez jamais d'argent avant d'avoir vu le véhicule. 
          Privilégiez les rencontres dans des lieux publics.
        </p>
      </div>

      {/* Copie réussie toast */}
      {copied && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-4 py-2 rounded-full shadow-lg animate-fadeIn">
          Numéro copié !
        </div>
      )}
    </div>
  )
}