// src/pages/ContactPage.jsx
import { useState } from 'react'
import { 
  Mail, MessageCircle, Phone, MapPin, Clock, 
  Send, CheckCircle, AlertCircle, Facebook, Twitter, Instagram
} from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setError('Veuillez remplir tous les champs obligatoires')
      return
    }
    // Ici tu enverrais le formulaire
    setSubmitted(true)
    setError('')
  }

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#E10600] to-[#FF4D4D] text-white px-4 pt-8 pb-12">
        <h1 className="text-2xl font-bold mb-2">Contactez-nous</h1>
        <p className="text-white/90 text-sm">
          Une question, un partenariat ? Notre équipe est là pour vous répondre.
        </p>
      </div>

      {/* Coordonnées rapides */}
      <div className="px-4 -mt-6">
        <div className="bg-white rounded-xl shadow-lg p-4 grid grid-cols-2 gap-3">
          <a 
            href="mailto:contact@asksecure.com"
            className="flex flex-col items-center p-3 bg-gray-50 rounded-lg"
          >
            <div className="w-10 h-10 bg-[#E10600]/10 rounded-full flex items-center justify-center mb-2">
              <Mail className="w-5 h-5 text-[#E10600]" />
            </div>
            <p className="text-xs font-medium text-gray-900">Email</p>
            <p className="text-[10px] text-gray-500 text-center">contact@asksecure.com</p>
          </a>
          
          <a 
            href="https://wa.me/2250000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-3 bg-green-50 rounded-lg"
          >
            <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center mb-2">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-xs font-medium text-gray-900">WhatsApp</p>
            <p className="text-[10px] text-gray-500">+225 XX XX XX XX</p>
          </a>
        </div>
      </div>

      {/* Formulaire de contact */}
      <div className="px-4 py-6">
        <h2 className="font-semibold text-gray-900 mb-4">Envoyez-nous un message</h2>
        
        {submitted ? (
          <div className="bg-green-50 rounded-xl p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <p className="font-medium text-gray-900 mb-1">Message envoyé !</p>
            <p className="text-sm text-gray-600">
              Nous vous répondrons dans les plus brefs délais.
            </p>
            <button
              onClick={() => {
                setSubmitted(false)
                setFormData({ name: '', email: '', subject: '', message: '' })
              }}
              className="mt-4 text-[#E10600] font-medium"
            >
              Envoyer un autre message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 text-sm rounded-xl p-3 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Nom complet <span className="text-[#E10600]">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                placeholder="Jean Dupont"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email <span className="text-[#E10600]">*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                placeholder="vous@email.com"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Sujet
              </label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600]"
              >
                <option value="">Choisissez un sujet</option>
                <option value="question">Question sur la plateforme</option>
                <option value="problem">Signaler un problème</option>
                <option value="partnership">Proposition de partenariat</option>
                <option value="other">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Message <span className="text-[#E10600]">*</span>
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="4"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                placeholder="Votre message..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Envoyer le message
            </button>
          </form>
        )}
      </div>


    </div>
  )
}