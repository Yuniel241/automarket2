// src/App.jsx
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AuthProvider } from './context/AuthContext'
import Navbar         from './components/layout/Navbar'
import Footer         from './components/layout/Footer'
import ProtectedRoute from './components/ui/ProtectedRoute'

import HomePage             from './pages/HomePage'
import ListingsPage         from './pages/ListingsPage'
import ListingDetailPage    from './pages/ListingDetailPage'
import VendorProfilePage    from './pages/VendorProfilePage'
import LoginPage            from './pages/LoginPage'
import RegisterPage         from './pages/RegisterPage'
import PublishPage          from './pages/PublishPage'
import DashboardPage        from './pages/DashboardPage'
import EditProfilePage      from './pages/EditProfilePage'
import EditListingPage      from './pages/EditListingPage'
import AdminDashboardPage   from './pages/AdminDashboardPage'
import AboutPage            from './pages/AboutPage'
import BlogPage             from './pages/BlogPage'
import CareersPage          from './pages/CareersPage'
import HelpPage             from './pages/HelpPage'
import ContactPage          from './pages/ContactPage'
import TermsPage            from './pages/TermsPage'
import { ConversationsPage, ChatPage } from './pages/MessagesPage'

function ScrollToTop() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location])
  return null
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="pt-20 overflow-x-hidden">
            <Routes>
              {/* Publiques */}
              <Route path="/"              element={<HomePage />} />
              <Route path="/listings"           element={<ListingsPage />} />
              <Route path="/listings/:id/edit"  element={<ProtectedRoute><EditListingPage /></ProtectedRoute>} />
              <Route path="/listings/:id"       element={<ListingDetailPage />} />
              <Route path="/vendeur/:identifier" element={<VendorProfilePage />} />
              <Route path="/login"         element={<LoginPage />} />
              <Route path="/register"      element={<RegisterPage />} />
              <Route path="/about"         element={<AboutPage />} />
              <Route path="/blog"          element={<BlogPage />} />
              <Route path="/careers"       element={<CareersPage />} />
              <Route path="/help"          element={<HelpPage />} />
              <Route path="/contact"       element={<ContactPage />} />
              <Route path="/terms"         element={<TermsPage />} />

              {/* Protégées */}
              <Route path="/publish" element={<ProtectedRoute><PublishPage /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
              <Route path="/admin"     element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
              <Route path="/profile/edit" element={<ProtectedRoute><EditProfilePage /></ProtectedRoute>} />
              <Route path="/messages"  element={<ProtectedRoute><ConversationsPage /></ProtectedRoute>} />
              <Route path="/messages/:conversationId" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />

              {/* 404 */}
              <Route
                path="*"
                element={
                  <div className="text-center py-20 px-4 text-gray-900">
                    <h1 className="text-2xl font-bold mb-2">Page introuvable</h1>
                    <p className="text-sm text-gray-500 mb-4">
                      La page que vous cherchez n'existe pas ou plus.
                    </p>
                    <a
                      href="/"
                      className="inline-flex items-center gap-2 text-sm text-[#E10600] hover:text-[#C00500] font-medium"
                    >
                      <span>Retour à l'accueil</span>
                    </a>
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}