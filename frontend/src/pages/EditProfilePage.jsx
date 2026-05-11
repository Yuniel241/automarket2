// src/pages/EditProfilePage.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { authApi } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import { getVendorPath, COUNTRIES } from '../utils/format'
import { 
  User, Phone, MessageCircle, MapPin, Globe, 
  Camera, X, CheckCircle, AlertCircle, Save,
  Facebook, Mail, Link as LinkIcon
} from 'lucide-react'

export default function EditProfilePage() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [removeAvatar, setRemoveAvatar] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      phone: '', whatsapp: '', messenger: '',
      city: 'Libreville', country: 'GA', bio: '',
      facebook: '', instagram: '', website: ''
    }
  })

  useEffect(() => {
    if (!user) return
    setValue('phone', user.phone || '')
    setValue('whatsapp', user.whatsapp || '')
    setValue('messenger', user.messenger || '')
    setValue('city', user.city || 'Libreville')
    setValue('country', user.country || 'GA')
    setValue('bio', user.bio || '')
    setValue('facebook', user.facebook || '')
    setValue('instagram', user.instagram || '')
    setValue('website', user.website || '')
  }, [user, setValue])

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('La photo ne doit pas dépasser 5 Mo')
        return
      }
      setAvatarFile(file)
      setRemoveAvatar(false)
      const r = new FileReader()
      r.onloadend = () => setAvatarPreview(r.result)
      r.readAsDataURL(file)
    }
  }

  const onSubmit = async (data) => {
    setLoading(true)
    setError(null)
    setSuccess(false)
    
    try {
      // Upload avatar si nouveau fichier
      if (avatarFile) {
        const fd = new FormData()
        fd.append('avatar', avatarFile)
        const r = await authApi.uploadAvatar(fd)
        updateUser(r.data.user)
      }
      
      // Mise à jour du profil
      const payload = { ...data }
      if (removeAvatar) payload.avatar = null
      
      const r = await authApi.updateProfile(payload)
      updateUser(r.data.user)
      setSuccess(true)
      
      // Redirection après 2 secondes
      setTimeout(() => {
        navigate(getVendorPath(user))
      }, 2000)
    } catch (e) {
      setError(e.response?.data?.message || 'Erreur lors de la mise à jour')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  const displayAvatar = removeAvatar ? null : (avatarPreview || (user.avatar && !avatarFile) ? (avatarPreview || user.avatar) : null)

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <h1 className="text-xl font-bold text-gray-900">Modifier mon profil</h1>
        <p className="text-xs text-gray-500 mt-1">
          Gérez vos informations personnelles
        </p>
      </div>

      <div className="px-4 py-4 max-w-xl mx-auto">
        {/* Messages */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-600 text-sm rounded-xl p-3 mb-4 flex items-start gap-2">
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Profil mis à jour avec succès ! Redirection...</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Nom (lecture seule) */}
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <label className="block text-xs font-medium text-gray-500 mb-1">Nom d'affichage</label>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#E10600] to-[#FF4D4D] rounded-full flex items-center justify-center text-white font-bold">
                {user.firstName?.[0]}{user.lastName?.[0]}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{user.firstName} {user.lastName}</p>
                <p className="text-xs text-gray-400">Non modifiable</p>
              </div>
            </div>
          </div>

          {/* Photo de profil */}
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Photo de profil
            </label>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#E10600]/20 to-[#FF4D4D]/20 flex items-center justify-center text-3xl font-bold text-[#E10600] overflow-hidden">
                  {displayAvatar ? (
                    <img src={displayAvatar} alt="" className="w-full h-full object-cover" />
                  ) : (
                    user.firstName?.[0] || '?'
                  )}
                </div>
                {avatarPreview && (
                  <button
                    type="button"
                    onClick={() => {
                      setAvatarFile(null)
                      setAvatarPreview(null)
                    }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div className="flex-1">
                <label className="block">
                  <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium cursor-pointer">
                    <Camera className="w-4 h-4" />
                    Choisir une photo
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                </label>
                <p className="text-xs text-gray-400 mt-2">Max 5 Mo • JPG, PNG</p>
                
                {user.avatar && !avatarFile && !removeAvatar && (
                  <button
                    type="button"
                    onClick={() => setRemoveAvatar(true)}
                    className="text-sm text-red-500 mt-2"
                  >
                    Supprimer la photo
                  </button>
                )}
                
                {(avatarFile || removeAvatar) && (
                  <button
                    type="button"
                    onClick={() => {
                      setAvatarFile(null)
                      setAvatarPreview(null)
                      setRemoveAvatar(false)
                    }}
                    className="text-sm text-gray-500 mt-2"
                  >
                    Annuler
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#E10600]" />
              Coordonnées
            </h2>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Téléphone
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    {...register('phone')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    placeholder="+241 01 23 45 67"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  WhatsApp
                </label>
                <div className="relative">
                  <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" />
                  <input
                    {...register('whatsapp')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    placeholder="+241 02 34 56 78"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Messenger
                </label>
                <div className="relative">
                  <Facebook className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-600" />
                  <input
                    {...register('messenger')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    placeholder="votre.profil"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Localisation */}
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#E10600]" />
              Localisation
            </h2>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Ville
                </label>
                <input
                  {...register('city')}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                  placeholder="Abidjan, Dakar..."
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Pays
                </label>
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

          {/* Bio */}
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Présentation
            </label>
            <textarea
              {...register('bio')}
              rows={3}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm resize-none"
              placeholder="Parlez de vous en quelques mots..."
            />
            <p className="text-xs text-gray-400 mt-1">
              {watch('bio')?.length || 0}/200 caractères
            </p>
          </div>

          {/* Réseaux sociaux */}
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-3">Réseaux sociaux</h2>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Facebook
                </label>
                <div className="relative">
                  <Facebook className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-600" />
                  <input
                    {...register('facebook')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    placeholder="facebook.com/votre.profil"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Instagram
                </label>
                <div className="relative">
                  <Camera className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-600" />
                  <input
                    {...register('instagram')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    placeholder="@votre.profil"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Site web
                </label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    {...register('website')}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm"
                    placeholder="https://..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Boutons d'action */}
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
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white py-3 rounded-xl font-medium disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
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