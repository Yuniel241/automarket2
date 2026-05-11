// src/pages/RegisterPage.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { authApi } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import { COUNTRIES } from '../utils/format'
import { 
  Eye, EyeOff, CheckCircle, XCircle, AlertCircle, 
  Mail, Lock, User, Phone, MapPin, Globe, ArrowRight,
  Facebook, MessageCircle
} from 'lucide-react'

export default function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ 
    defaultValues: { country: 'GA', city: 'Libreville' } 
  })
  
  const passwordValue = watch('password', '')
  const confirmPasswordValue = watch('confirmPassword', '')

  // Validation en temps réel du mot de passe
  const passwordChecks = {
    length: passwordValue.length >= 8,
    number: /\d/.test(passwordValue),
    uppercase: /[A-Z]/.test(passwordValue),
    lowercase: /[a-z]/.test(passwordValue),
  }

  const onSubmit = async (data) => {
    if (!acceptedTerms) {
      setError('Vous devez accepter les conditions d\'utilisation')
      return
    }
    
    if (data.password !== data.confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const res = await authApi.register(data)
      login(res.data.token, res.data.user)
      navigate('/dashboard')
    } catch (e) {
      setError(e.response?.data?.message || 'Erreur lors de la création du compte')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E10600]/5 to-[#FF4D4D]/5 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-md relative overflow-hidden">
        
        {/* Éléments décoratifs */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E10600]/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#FF4D4D]/10 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="relative">
          {/* En-tête */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Créer un compte
            </h1>
            <p className="text-sm text-gray-500">
              Rejoignez la communauté Ask_Cars
            </p>
          </div>

          {/* Message d'erreur */}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm rounded-xl p-4 mb-4 border border-red-100 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Prénom et Nom */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Prénom <span className="text-[#E10600]">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    {...register('firstName', { required: 'Prénom requis' })}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                    placeholder="mon prénom"
                  />
                </div>
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Nom <span className="text-[#E10600]">*</span>
                </label>
                <input
                  {...register('lastName', { required: 'Nom requis' })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                  placeholder="mon nom"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email <span className="text-[#E10600]">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email requis',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Email invalide'
                    }
                  })}
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                  placeholder="vous@email.com"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                WhatsApp <span className="text-gray-400">(avec indicatif)</span>
              </label>
              <div className="relative">
                <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  {...register('whatsapp')}
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                  placeholder="+241 01 23 45 67"
                />
              </div>
            </div>

            {/* Téléphone */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Téléphone
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  {...register('phone')}
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                  placeholder="+241 02 34 56 78"
                />
              </div>
            </div>

            {/* Ville et Pays */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Ville</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    {...register('city')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                    placeholder="Libreville"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Pays</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    {...register('country')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20 appearance-none"
                  >
                    {COUNTRIES.map(({ code, name }) => (
                      <option key={code} value={code}>{name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Mot de passe <span className="text-[#E10600]">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { 
                    required: 'Mot de passe requis',
                    minLength: {
                      value: 8,
                      message: 'Minimum 8 caractères'
                    }
                  })}
                  className="w-full pl-9 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              {/* Force du mot de passe */}
              {passwordValue && (
                <div className="mt-2 space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <div className={`h-1 flex-1 rounded-full ${
                      passwordChecks.length ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                    <div className={`h-1 flex-1 rounded-full ${
                      passwordChecks.number ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                    <div className={`h-1 flex-1 rounded-full ${
                      passwordChecks.uppercase ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                    <div className={`h-1 flex-1 rounded-full ${
                      passwordChecks.lowercase ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  </div>
                  <ul className="text-xs space-y-1">
                    <li className={`flex items-center gap-1 ${passwordChecks.length ? 'text-green-600' : 'text-gray-400'}`}>
                      {passwordChecks.length ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      8 caractères minimum
                    </li>
                    <li className={`flex items-center gap-1 ${passwordChecks.number ? 'text-green-600' : 'text-gray-400'}`}>
                      {passwordChecks.number ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      Au moins 1 chiffre
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Confirmation mot de passe */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Confirmer le mot de passe <span className="text-[#E10600]">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  {...register('confirmPassword', { 
                    required: 'Confirmation requise'
                  })}
                  className="w-full pl-9 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {confirmPasswordValue && passwordValue !== confirmPasswordValue && (
                <p className="text-red-500 text-xs mt-1">Les mots de passe ne correspondent pas</p>
              )}
            </div>

            {/* Conditions d'utilisation */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-gray-300 text-[#E10600] focus:ring-[#E10600]"
              />
              <label htmlFor="terms" className="text-xs text-gray-600">
                J'accepte les{' '}
                <Link to="/terms" className="text-[#E10600] hover:underline">
                  conditions d'utilisation
                </Link>{' '}
                et la{' '}
                <Link to="/privacy" className="text-[#E10600] hover:underline">
                  politique de confidentialité
                </Link>
              </label>
            </div>

            {/* Bouton d'inscription */}
            <button
              type="submit"
              disabled={loading || !acceptedTerms}
              className="w-full bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#E10600]/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Créer mon compte
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Lien connexion */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-[#E10600] font-semibold hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}