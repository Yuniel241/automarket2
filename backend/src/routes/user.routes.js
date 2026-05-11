// src/routes/user.routes.js
const router = require("express").Router();
const { getPublicProfile } = require("../controllers/user.controller");

// Accessible par slug (jean-auto-abidjan) ou par id numérique
router.get("/:identifier", getPublicProfile);

module.exports = router;