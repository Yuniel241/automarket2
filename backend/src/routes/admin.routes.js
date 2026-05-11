const router = require("express").Router();
const { authMiddleware } = require("../middleware/auth.middleware");
const { adminOnly } = require("../middleware/admin.middleware");
const ctrl = require("../controllers/admin.controller");

// Toutes les routes admin nécessitent un utilisateur authentifié + admin
router.use(authMiddleware, adminOnly);

router.get("/summary", ctrl.getSummary);
router.get("/users",   ctrl.getUsersOverview);

module.exports = router;

