const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Démarrer ou récupérer une conversation existante
const getOrCreateConversation = async (req, res, next) => {
  try {
    const { recipientId, listingId } = req.body;
    const senderId = req.user.id;

    if (senderId === parseInt(recipientId))
      return res.status(400).json({ success: false, message: "Vous ne pouvez pas vous envoyer un message." });

    // Chercher une conversation existante entre ces deux utilisateurs pour cette annonce
    const existing = await prisma.conversation.findFirst({
      where: {
        ...(listingId && { listingId: parseInt(listingId) }),
        participants: { every: { id: { in: [senderId, parseInt(recipientId)] } } },
      },
      include: { messages: { orderBy: { createdAt: "asc" }, take: 50 }, participants: { select: { id: true, firstName: true, lastName: true, avatar: true } } },
    });

    if (existing) return res.json({ success: true, data: existing });

    const conv = await prisma.conversation.create({
      data: {
        ...(listingId && { listingId: parseInt(listingId) }),
        participants: { connect: [{ id: senderId }, { id: parseInt(recipientId) }] },
      },
      include: { messages: true, participants: { select: { id: true, firstName: true, lastName: true, avatar: true } } },
    });

    res.status(201).json({ success: true, data: conv });
  } catch (e) { next(e); }
};

// Envoyer un message
const sendMessage = async (req, res, next) => {
  try {
    const { content, recipientId } = req.body;
    const { conversationId } = req.params;

    const conv = await prisma.conversation.findUnique({
      where: { id: parseInt(conversationId) },
      include: { participants: true },
    });

    if (!conv) return res.status(404).json({ success: false, message: "Conversation introuvable." });

    const isParticipant = conv.participants.some((p) => p.id === req.user.id);
    if (!isParticipant) return res.status(403).json({ success: false, message: "Accès refusé." });

    const msg = await prisma.message.create({
      data: {
        content,
        conversationId: parseInt(conversationId),
        senderId: req.user.id,
        receiverId: parseInt(recipientId),
      },
      include: { sender: { select: { id: true, firstName: true, lastName: true } } },
    });

    // Mettre à jour updatedAt de la conversation
    await prisma.conversation.update({ where: { id: parseInt(conversationId) }, data: { updatedAt: new Date() } });

    res.status(201).json({ success: true, data: msg });
  } catch (e) { next(e); }
};

// Mes conversations
const getMyConversations = async (req, res, next) => {
  try {
    const convs = await prisma.conversation.findMany({
      where: { participants: { some: { id: req.user.id } } },
      include: {
        participants: { select: { id: true, firstName: true, lastName: true, avatar: true } },
        listing: { select: { id: true, title: true, brand: true, model: true, images: { where: { isPrimary: true }, take: 1 } } },
        messages: { orderBy: { createdAt: "desc" }, take: 1 },
      },
      orderBy: { updatedAt: "desc" },
    });
    res.json({ success: true, data: convs });
  } catch (e) { next(e); }
};

// Messages d'une conversation
const getMessages = async (req, res, next) => {
  try {
    const conv = await prisma.conversation.findUnique({
      where: { id: parseInt(req.params.conversationId) },
      include: {
        participants: { select: { id: true, firstName: true, lastName: true, avatar: true } },
        listing: { select: { id: true, title: true, brand: true, model: true, images: { where: { isPrimary: true }, take: 1 } } },
      },
    });
    if (!conv) return res.status(404).json({ success: false, message: "Introuvable." });
    if (!conv.participants.some((p) => p.id === req.user.id))
      return res.status(403).json({ success: false, message: "Accès refusé." });

    // Marquer les messages reçus comme lus
    await prisma.message.updateMany({
      where: { conversationId: conv.id, receiverId: req.user.id, isRead: false },
      data: { isRead: true },
    });

    const messages = await prisma.message.findMany({
      where: { conversationId: conv.id },
      include: { sender: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { createdAt: "asc" },
    });

    res.json({ success: true, data: { messages, conversation: { participants: conv.participants, listing: conv.listing } } });
  } catch (e) { next(e); }
};

// Nombre de messages non lus
const getUnreadCount = async (req, res, next) => {
  try {
    const count = await prisma.message.count({ where: { receiverId: req.user.id, isRead: false } });
    res.json({ success: true, count });
  } catch (e) { next(e); }
};

module.exports = { getOrCreateConversation, sendMessage, getMyConversations, getMessages, getUnreadCount };