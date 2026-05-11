// src/routes/listing.routes.js
const router = require("express").Router();
const { body } = require("express-validator");
const ctrl   = require("../controllers/listing.controller");
const { authMiddleware } = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const validation = [
  body("title").trim().isLength({ min: 10, max: 120 }),
  body("description").trim().isLength({ min: 20 }),
  body("price").isFloat({ min: 0 }),
  body("brand").trim().notEmpty(),
  body("model").trim().notEmpty(),
  body("year").isInt({ min: 1950, max: new Date().getFullYear() + 1 }),
  body("mileage").isInt({ min: 0 }),
  body("fuel").isIn(["ESSENCE","DIESEL","ELECTRIQUE","HYBRIDE","GPL","AUTRE"]),
  body("transmission").isIn(["MANUELLE","AUTOMATIQUE","SEMI_AUTOMATIQUE"]),
  body("city").trim().notEmpty(),
];

// Ordre important : routes spécifiques avant les routes paramétrées
router.get("/brands", ctrl.getBrands);
router.get("/me/listings", authMiddleware, ctrl.getMyListings);
router.get("/", ctrl.getListings);
router.get("/:id", ctrl.getListingById);
router.post("/", authMiddleware, upload.array("images", 10), validation, ctrl.createListing);
router.put("/:id", authMiddleware, ctrl.updateListing);
router.delete("/:id", authMiddleware, ctrl.deleteListing);

module.exports = router;