// src/routes/auth.routes.js
const router = require("express").Router();
const { body } = require("express-validator");
const ctrl = require("../controllers/auth.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

router.post("/register", [
  body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 8 }),
  body("firstName").trim().notEmpty(),
  body("lastName").trim().notEmpty(),
], ctrl.register);

router.post("/login", [
  body("email").isEmail().normalizeEmail(),
  body("password").notEmpty(),
], ctrl.login);

router.get("/me", authMiddleware, ctrl.getMe);
router.put("/profile", authMiddleware, ctrl.updateProfile);

module.exports = router;