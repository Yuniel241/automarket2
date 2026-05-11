// src/pages/LoginPage.jsx
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { authApi } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import { 
  Eye, EyeOff, Mail, Lock, ArrowRight, 
  Facebook, MessageCircle, AlertCircle, Shield
} from 'lucide-react'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  
  const { register, handleSubmit } = useForm()
  const redirectTo = location.state?.from || '/dashboard'

  const onSubmit = async (data) => {
    setLoading(true)
    setError(null)
    try {
      const res = await authApi.login(data)
      login(res.data.token, res.data.user, rememberMe)
      navigate(redirectTo)
    } catch (e) {
      setError(e.response?.data?.message || 'Email ou mot de passe incorrect')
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
          {/* Logo ou icône */}
          <div className="text-center mb-6">
            <div className="inline-flex p-3 bg-[#E10600]/10 rounded-2xl mb-3">
              <Shield className="w-8 h-8 text-[#E10600]" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Content de vous revoir !
            </h1>
            <p className="text-sm text-gray-500">
              Connectez-vous pour accéder à votre compte
            </p>
          </div>

          {/* Message d'erreur */}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm rounded-xl p-4 mb-4 border border-red-100 flex items-start gap-2 animate-shake">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  {...register('email', { required: true })}
                  className="w-full pl-9 pr-3 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20 transition-all"
                  placeholder="vous@email.com"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-medium text-gray-700">
                  Mot de passe
                </label>
                <Link 
                  to="/forgot-password" 
                  className="text-xs text-[#E10600] hover:underline"
                >
                  Mot de passe oublié ?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { required: true })}
                  className="w-full pl-9 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20 transition-all"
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
            </div>

            {/* Se souvenir de moi */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#E10600] focus:ring-[#E10600]"
                />
                <span className="text-sm text-gray-600">Se souvenir de moi</span>
              </label>
            </div>

            {/* Bouton connexion */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#E10600]/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Se connecter
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>


          {/* Lien inscription */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Pas encore de compte ?{' '}
            <Link to="/register" className="text-[#E10600] font-semibold hover:underline">
              Créer un compte gratuitement
            </Link>
          </p>

          {/* Badge sécurité */}
          <div className="mt-4 text-center">
            <div className="inline-flex items-center gap-1 text-xs text-gray-400">
              <Shield className="w-3 h-3" />
              Connexion sécurisée • Chiffrement SSL
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}