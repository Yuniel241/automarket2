// src/routes/upload.routes.js
const router = require("express").Router();
const { PrismaClient } = require("@prisma/client");
const { authMiddleware } = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");
const fs   = require("fs");
const path = require("path");
const prisma = new PrismaClient();

// Avatar utilisateur
router.post("/avatar", authMiddleware, upload.single("avatar"), async (req, res, next) => {
  try {
    if (!req.file)
      return res.status(400).json({ success: false, message: "Aucune photo reçue." });

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ success: false, message: "Utilisateur introuvable." });

    // Supprimer l'ancien avatar si existant
    if (user.avatar) {
      const oldFilename = user.avatar.replace("/uploads/", "");
      const oldPath = path.join(__dirname, "../uploads", oldFilename);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    const avatarUrl = `/uploads/${req.file.filename}`;
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: { avatar: avatarUrl },
    });

    const fmt = (u) => ({
      id: u.id, email: u.email, firstName: u.firstName, lastName: u.lastName,
      phone: u.phone, whatsapp: u.whatsapp, messenger: u.messenger,
      city: u.city, country: u.country, bio: u.bio, avatar: u.avatar,
      slug: u.slug, isVerified: u.isVerified, createdAt: u.createdAt,
    });
    res.json({ success: true, user: fmt(updated) });
  } catch (e) { next(e); }
});

router.post("/listing/:listingId", authMiddleware, upload.array("images", 10), async (req, res, next) => {
  try {
    const listing = await prisma.listing.findUnique({ where: { id: parseInt(req.params.listingId) } });
    if (!listing || listing.userId !== req.user.id)
      return res.status(403).json({ success: false, message: "Accès refusé." });
    if (!req.files?.length)
      return res.status(400).json({ success: false, message: "Aucun fichier reçu." });

    const existing = await prisma.image.count({ where: { listingId: listing.id } });
    await prisma.image.createMany({
      data: req.files.map((f, i) => ({
        url: `/uploads/${f.filename}`, filename: f.filename,
        isPrimary: existing === 0 && i === 0,
        order: existing + i, listingId: listing.id,
      })),
    });
    res.json({ success: true, message: `${req.files.length} image(s) ajoutée(s).` });
  } catch (e) { next(e); }
});

router.delete("/image/:imageId", authMiddleware, async (req, res, next) => {
  try {
    const image = await prisma.image.findUnique({
      where: { id: parseInt(req.params.imageId) }, include: { listing: true },
    });
    if (!image || image.listing.userId !== req.user.id)
      return res.status(403).json({ success: false, message: "Accès refusé." });

    const p = path.join(__dirname, "../uploads", image.filename);
    if (fs.existsSync(p)) fs.unlinkSync(p);
    await prisma.image.delete({ where: { id: image.id } });
    res.json({ success: true });
  } catch (e) { next(e); }
});

module.exports = router;