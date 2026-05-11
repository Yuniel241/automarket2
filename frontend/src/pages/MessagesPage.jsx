// src/pages/MessagesPage.jsx
import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { 
  MessageCircle, Car, SendHorizonal, ChevronLeft, 
  Check, CheckCheck, Image, Phone, MoreVertical,
  User, Clock, Search, X
} from 'lucide-react'
import { messagesApi } from '../api/users'
import { useAuth } from '../context/AuthContext'
import { getVendorPath } from '../utils/format'

// Liste des conversations
export function ConversationsPage() {
  const { user } = useAuth()
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    messagesApi.getConversations()
      .then((r) => setConversations(r.data.data))
      .finally(() => setLoading(false))
  }, [])

  const filteredConversations = conversations.filter(conv => {
    const other = conv.participants.find((p) => p.id !== user?.id)
    const lastMsg = conv.messages[0]
    return other?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           other?.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           lastMsg?.content?.toLowerCase().includes(searchTerm.toLowerCase())
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse"></div>
        </div>
        <div className="px-4 py-4 space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex gap-3 animate-pulse">
              <div className="w-14 h-14 bg-gray-200 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-4 z-10">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-gray-900">Messages</h1>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        {/* Barre de recherche */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="search"
            placeholder="Rechercher une conversation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#E10600]"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>
      </div>

      {/* Liste des conversations */}
      {filteredConversations.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <MessageCircle className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-900 font-medium mb-2">Aucune conversation</p>
          <p className="text-sm text-gray-500 text-center mb-6">
            Contactez un vendeur pour démarrer une discussion
          </p>
          <Link
            to="/listings"
            className="bg-[#E10600] text-white px-6 py-3 rounded-xl font-medium"
          >
            Voir les annonces
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {filteredConversations.map((conv) => {
            const other = conv.participants.find((p) => p.id !== user?.id)
            const lastMsg = conv.messages[0]
            const unreadCount = conv.messages.filter(m => !m.read && m.senderId !== user?.id).length
            const listingImg = conv.listing?.images?.[0]

            return (
              <Link
                key={conv.id}
                to={`/messages/${conv.id}`}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                {/* Avatar */}
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E10600] to-[#FF4D4D] flex items-center justify-center text-white font-bold text-lg overflow-hidden">
                    {other?.avatar ? (
                      <img src={other.avatar} alt="" className="w-full h-full object-cover" />
                    ) : (
                      other?.firstName?.[0] || '?'
                    )}
                  </div>
                  {other?.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                  )}
                </div>

                {/* Infos */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-gray-900 truncate">
                      {other?.firstName} {other?.lastName}
                    </p>
                    {lastMsg && (
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(lastMsg.createdAt).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short'
                        })}
                      </p>
                    )}
                  </div>

                  {/* Annonce liée */}
                  {conv.listing && (
                    <div className="flex items-center gap-1 mb-1">
                      <Car className="w-3 h-3 text-[#E10600]" />
                      <p className="text-xs text-[#E10600] font-medium truncate">
                        {conv.listing.brand} {conv.listing.model} - {conv.listing.year}
                      </p>
                    </div>
                  )}

                  {/* Dernier message */}
                  {lastMsg && (
                    <div className="flex items-center gap-1">
                      {lastMsg.senderId === user?.id && (
                        <span className="text-xs text-gray-400">
                          {lastMsg.read ? <CheckCheck className="w-3 h-3 text-blue-500" /> : <Check className="w-3 h-3" />}
                        </span>
                      )}
                      <p className={`text-sm truncate flex-1 ${unreadCount > 0 ? 'font-semibold text-gray-900' : 'text-gray-500'}`}>
                        {lastMsg.content}
                      </p>
                    </div>
                  )}
                </div>

                {/* Badge non lu + miniature annonce */}
                <div className="flex flex-col items-end gap-2">
                  {unreadCount > 0 && (
                    <span className="bg-[#E10600] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                  {listingImg && (
                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-gray-200">
                      <img src={listingImg.url} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

// Vue d'une conversation
export function ChatPage() {
  const { conversationId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [conv, setConv] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showDetails, setShowDetails] = useState(false)
  const bottomRef = useRef(null)

  const loadMessages = async () => {
    try {
      const res = await messagesApi.getMessages(conversationId)
      const { messages: msgs, conversation: convData } = res.data.data
      setMessages(msgs)
      setConv(convData ? { 
        participants: convData.participants || [], 
        listing: convData.listing,
        createdAt: convData.createdAt
      } : null)
      setLoading(false)
      
      // Scroll to bottom après chargement
      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } catch {
      navigate('/messages')
    }
  }

  useEffect(() => {
    loadMessages()
    const interval = setInterval(loadMessages, 5000) // Polling toutes les 5 secondes
    return () => clearInterval(interval)
  }, [conversationId])

  const sendMessage = async (e) => {
    e?.preventDefault()
    if (!input.trim() || sending) return

    const other = conv?.participants?.find((p) => p.id !== user?.id)
    if (!other) return

    setSending(true)
    try {
      await messagesApi.send(conversationId, { 
        content: input.trim(), 
        recipientId: other.id 
      })
      setInput('')
      await loadMessages()
    } finally {
      setSending(false)
    }
  }

  const other = conv?.participants?.find((p) => p.id !== user?.id)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white px-4 py-3 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
          <div className="flex-1">
            <div className="h-5 bg-gray-200 rounded w-1/3 animate-pulse"></div>
          </div>
        </div>
        <div className="p-4 space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
              <div className="w-2/3 h-12 bg-gray-200 rounded-2xl animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-3 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/messages')} 
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <Link 
            to={getVendorPath(other)} 
            className="flex-1 flex items-center gap-3 min-w-0"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E10600] to-[#FF4D4D] flex items-center justify-center text-white font-bold overflow-hidden">
                {other?.avatar ? (
                  <img src={other.avatar} alt="" className="w-full h-full object-cover" />
                ) : (
                  other?.firstName?.[0] || '?'
                )}
              </div>
              {other?.isOnline && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate">
                {other?.firstName} {other?.lastName}
              </p>
              <p className="text-xs text-gray-500">
                {other?.isOnline ? 'En ligne' : 'Hors ligne'}
              </p>
            </div>
          </Link>

          <button 
            onClick={() => setShowDetails(!showDetails)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        {/* Détails de la conversation */}
        {showDetails && conv?.listing && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <Link 
              to={`/listings/${conv.listing.id}`}
              className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <img 
                  src={conv.listing.images?.[0]?.url} 
                  alt={conv.listing.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">
                  {conv.listing.brand} {conv.listing.model}
                </p>
                <p className="text-xs text-[#E10600] font-bold">
                  {conv.listing.price?.toLocaleString()} {conv.listing.currency}
                </p>
              </div>
            </Link>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg, index) => {
          const isMe = msg.senderId === user?.id
          const showDate = index === 0 || 
            new Date(msg.createdAt).toDateString() !== new Date(messages[index - 1]?.createdAt).toDateString()

          return (
            <div key={msg.id}>
              {showDate && (
                <div className="flex justify-center my-4">
                  <span className="text-xs bg-gray-200 text-gray-600 px-3 py-1 rounded-full">
                    {new Date(msg.createdAt).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long'
                    })}
                  </span>
                </div>
              )}
              
              <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] group relative`}>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                    isMe 
                      ? 'bg-[#E10600] text-white rounded-br-sm' 
                      : 'bg-white text-gray-900 rounded-bl-sm border border-gray-100'
                  }`}>
                    <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                    <div className={`flex items-center justify-end gap-1 mt-1 text-xs ${
                      isMe ? 'text-white/70' : 'text-gray-400'
                    }`}>
                      <span>
                        {new Date(msg.createdAt).toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      {isMe && (
                        <span>
                          {msg.read ? (
                            <CheckCheck className="w-3 h-3 text-blue-300" />
                          ) : (
                            <Check className="w-3 h-3" />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 py-3">
        <form onSubmit={sendMessage} className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  sendMessage(e)
                }
              }}
              placeholder="Écrire un message..."
              rows={Math.min(3, input.split('\n').length)}
              className="w-full px-4 py-2.5 pr-12 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20 resize-none max-h-24"
            />
            <button
              type="button"
              className="absolute right-2 bottom-2 p-1.5 text-gray-400 hover:text-[#E10600] rounded-full"
            >
              <Image className="w-4 h-4" />
            </button>
          </div>
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="w-10 h-10 bg-[#E10600] text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#C00500] transition-colors flex-shrink-0"
          >
            <SendHorizonal className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  )
}