// src/routes/message.routes.js
const router = require("express").Router();
const ctrl = require("../controllers/message.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

router.use(authMiddleware); // Toutes les routes messages sont protégées

router.get("/unread",                          ctrl.getUnreadCount);
router.get("/conversations",                   ctrl.getMyConversations);
router.post("/conversations",                  ctrl.getOrCreateConversation);
router.get("/conversations/:conversationId",   ctrl.getMessages);
router.post("/conversations/:conversationId",  ctrl.sendMessage);

module.exports = router;