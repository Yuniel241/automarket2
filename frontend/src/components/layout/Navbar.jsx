// src/components/layout/Navbar.jsx
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { 
  Menu, X, MessageCircle, Search, Home, PlusCircle, User, 
  LogIn, LogOut, ClipboardList, Shield, Car, Bell, ChevronDown,
  Settings, Heart
} from 'lucide-react'
import logo from '../../assets/ask_cars_logo_rmbg.png'
import { useAuth } from '../../context/AuthContext'
import { messagesApi } from '../../api/users'
import { getVendorPath } from '../../utils/format'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [unread, setUnread] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const profilePath = getVendorPath(user)

  // Détection du scroll pour changer le style de la navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Compteur messages non lus
  useEffect(() => {
    if (!isAuthenticated) return
    messagesApi.getUnreadCount()
      .then((r) => setUnread(r.data.count))
      .catch(() => {})
    const interval = setInterval(() => {
      messagesApi.getUnreadCount().then((r) => setUnread(r.data.count)).catch(() => {})
    }, 30000)
    return () => clearInterval(interval)
  }, [isAuthenticated])

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
    setProfileMenuOpen(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/listings?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
    }
  }

  return (
    <>
      {/* Navbar principale */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
          : 'bg-white border-b border-gray-100 py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            {/* Logo avec animation */}
            <Link to="/" className="flex items-center gap-2 group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img 
                src={logo} 
                alt="Ask_Cars" 
                className="h-12 w-auto transition-transform duration-300 group-hover:scale-105" 
              />
              <span className="font-display font-bold text-xl text-gray-900 hidden sm:block">
                Ask<span className="text-[#E10600]">_</span>Cars
              </span>
            </Link>

            {/* Barre de recherche desktop */}
            <div className="hidden md:block flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Rechercher une voiture, une marque..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20 transition-all"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <button type="submit" className="sr-only">Rechercher</button>
              </form>
            </div>

            {/* Navigation desktop */}
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/listings"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-[#E10600] hover:bg-gray-50 rounded-full transition-all"
              >
                <span className="flex items-center gap-1.5">
                  <Car className="w-4 h-4" />
                  Annonces
                </span>
              </Link>

              {isAuthenticated ? (
                <>
                  {/* Messages avec badge */}
                  <Link
                    to="/messages"
                    className="relative px-3 py-2 text-gray-700 hover:text-[#E10600] hover:bg-gray-50 rounded-full transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {unread > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 bg-[#E10600] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                        {unread > 9 ? '9+' : unread}
                      </span>
                    )}
                  </Link>

                  {/* Menu profil */}
                  <div className="relative">
                    <button
                      onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                      className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-[#E10600] hover:bg-gray-50 rounded-full transition-all"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-[#E10600] to-[#FF4D4D] rounded-full flex items-center justify-center text-white font-semibold">
                        {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                        profileMenuOpen ? 'rotate-180' : ''
                      }`} />
                    </button>

                    {/* Dropdown menu */}
                    {profileMenuOpen && (
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 animate-fadeIn">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="font-medium text-gray-900">
                            {user?.firstName || user?.email}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {user?.isAdmin ? 'Administrateur' : 'Membre Ask_Cars'}
                          </p>
                        </div>
                        
                        <Link
                          to={profilePath}
                          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setProfileMenuOpen(false); }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#E10600] transition-colors"
                        >
                          <User className="w-4 h-4" />
                          Mon profil
                        </Link>

                        <Link
                          to="/dashboard"
                          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setProfileMenuOpen(false); }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#E10600] transition-colors"
                        >
                          <ClipboardList className="w-4 h-4" />
                          Mes annonces
                        </Link>

                        <Link
                          to="/favorites"
                          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setProfileMenuOpen(false); }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#E10600] transition-colors"
                        >
                          <Heart className="w-4 h-4" />
                          Favoris
                        </Link>

                        <Link
                          to="/settings"
                          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setProfileMenuOpen(false); }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#E10600] transition-colors"
                        >
                          <Settings className="w-4 h-4" />
                          Paramètres
                        </Link>

                        {user?.isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setProfileMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#E10600] hover:bg-gray-50 border-t border-gray-100 mt-1 pt-2"
                          >
                            <Shield className="w-4 h-4" />
                            Dashboard Admin
                          </Link>
                        )}

                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-500 hover:text-[#E10600] hover:bg-gray-50 border-t border-gray-100 mt-1 pt-2 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Déconnexion
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Bouton publier */}
                  <Link
                    to="/publish"
                    className="ml-2 bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-[#E10600]/25 transition-all transform hover:-translate-y-0.5 flex items-center gap-1.5"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Publier</span>
                  </Link>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:text-[#E10600] hover:bg-gray-50 rounded-full transition-all"
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/register"
                    className="bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-[#E10600]/25 transition-all transform hover:-translate-y-0.5"
                  >
                    S'inscrire
                  </Link>
                </div>
              )}
            </div>

            {/* Menu burger mobile */}
            <button 
              onClick={() => setMenuOpen(!menuOpen)} 
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              {menuOpen ? (
                <X className="w-5 h-5 text-gray-700" />
              ) : (
                <Menu className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm top-0"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl animate-slideIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header mobile menu */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <span className="font-display font-bold text-xl">
                Menu
              </span>
              <button 
                onClick={() => setMenuOpen(false)}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profil section si connecté */}
            {isAuthenticated && (
              <div className="p-4 bg-gradient-to-r from-[#E10600]/5 to-transparent border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E10600] to-[#FF4D4D] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{user?.firstName || 'Utilisateur'}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation mobile */}
            <div className="p-4 space-y-1">
              <MobileLink to="/" icon={<Home className="w-5 h-5" />} label="Accueil" close={() => setMenuOpen(false)} />
              <MobileLink to="/listings" icon={<Car className="w-5 h-5" />} label="Annonces" close={() => setMenuOpen(false)} />
              
              {isAuthenticated ? (
                <>
                  <MobileLink to="/publish" icon={<PlusCircle className="w-5 h-5" />} label="Publier une annonce" close={() => setMenuOpen(false)} highlight />
                  <MobileLink to="/dashboard" icon={<ClipboardList className="w-5 h-5" />} label="Mes annonces" close={() => setMenuOpen(false)} />
                  <MobileLink to="/messages" icon={<MessageCircle className="w-5 h-5" />} label="Messages" close={() => setMenuOpen(false)} badge={unread} />
                  <MobileLink to={profilePath} icon={<User className="w-5 h-5" />} label="Mon profil" close={() => setMenuOpen(false)} />
                  <MobileLink to="/favorites" icon={<Heart className="w-5 h-5" />} label="Mes favoris" close={() => setMenuOpen(false)} />
                  <MobileLink to="/settings" icon={<Settings className="w-5 h-5" />} label="Paramètres" close={() => setMenuOpen(false)} />
                  
                  {user?.isAdmin && (
                    <MobileLink to="/admin" icon={<Shield className="w-5 h-5" />} label="Administration" close={() => setMenuOpen(false)} admin />
                  )}
                  
                  <div className="pt-4 mt-4 border-t border-gray-100">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-[#E10600] font-medium hover:bg-gray-50 rounded-xl transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Déconnexion</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-3 pt-4">
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="block w-full text-center px-4 py-3 bg-gray-100 text-gray-900 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="block w-full text-center px-4 py-3 bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    Créer un compte
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bottom navigation mobile (app-like) - UNE SEULE VERSION */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around px-2 py-1">
          <BottomNavItem
            to="/"
            icon={<Home className="w-5 h-5" />}
            label="Accueil"
            active={location.pathname === '/'}
          />
          <BottomNavItem
            to="/listings"
            icon={<Search className="w-5 h-5" />}
            label="Explorer"
            active={location.pathname.startsWith('/listings')}
          />
          
          {/* Bouton central plus gros */}
          <Link
            to="/publish"
            className="relative -top-5 bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <PlusCircle className="w-7 h-7" />
          </Link>
          
          <BottomNavItem
            to="/messages"
            icon={<MessageCircle className="w-5 h-5" />}
            label="Messages"
            active={location.pathname === '/messages'}
            badge={unread}
          />
          {isAuthenticated ? (
            <BottomNavItem
              to={profilePath}
              icon={<User className="w-5 h-5" />}
              label="Profil"
              active={location.pathname === profilePath || location.pathname.startsWith('/dashboard')}
            />
          ) : (
            <BottomNavItem
              to="/login"
              icon={<LogIn className="w-5 h-5" />}
              label="Connexion"
              active={location.pathname === '/login'}
            />
          )}
        </div>
      </div>
    </>
  )
}

// Composant pour les liens du menu mobile
const MobileLink = ({ to, icon, label, close, badge, highlight, admin }) => (
  <Link
    to={to}
    onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); close() }}
    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
      highlight 
        ? 'bg-gradient-to-r from-[#E10600] to-[#FF4D4D] text-white font-medium shadow-md' 
        : admin
        ? 'text-[#E10600] font-medium hover:bg-gray-50'
        : 'text-gray-700 hover:bg-gray-50 hover:text-[#E10600]'
    }`}>

    <span className="flex items-center gap-3">
      {icon}
      <span>{label}</span>
    </span>
    {badge > 0 && (
      <span className="bg-[#E10600] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
        {badge}
      </span>
    )}
  </Link>
)

// Composant pour la navigation bottom mobile
const BottomNavItem = ({ to, icon, label, active, badge }) => (
  <Link
    to={to}
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    className={`flex-1 flex flex-col items-center justify-center py-2 text-xs relative transition-colors ${
      active ? 'text-[#E10600]' : 'text-gray-500 hover:text-gray-700'
    }`}>

    <span className="relative">
      {icon}
      {badge > 0 && (
        <span className="absolute -top-1 -right-1 bg-[#E10600] text-white text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center animate-pulse">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </span>
    <span className="mt-0.5 text-[10px]">{label}</span>
  </Link>
)