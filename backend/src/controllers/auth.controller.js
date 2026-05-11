const bcrypt    = require("bcryptjs");
const jwt       = require("jsonwebtoken");
const slugify   = require("slugify");
const fs        = require("fs");
const path      = require("path");
const { PrismaClient } = require("@prisma/client");
const { validationResult } = require("express-validator");
const prisma = new PrismaClient();

const genToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "30d" });

const fmt = (u) => ({
  id: u.id, email: u.email, firstName: u.firstName, lastName: u.lastName,
  phone: u.phone, whatsapp: u.whatsapp, messenger: u.messenger,
  city: u.city, country: u.country, bio: u.bio, avatar: u.avatar,
  slug: u.slug, isVerified: u.isVerified, createdAt: u.createdAt,
});

const isAdmin = (email) => {
  const raw = process.env.ADMIN_EMAILS || "";
  return raw.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean).includes((email || "").toLowerCase());
};

// Génère un slug unique à partir du prénom + nom + ville
const generateSlug = async (firstName, lastName, city) => {
  const base = slugify(`${firstName} ${lastName} ${city || ""}`, { lower: true, strict: true });
  let slug = base;
  let i = 1;
  while (await prisma.user.findUnique({ where: { slug } })) {
    slug = `${base}-${i++}`;
  }
  return slug;
};

const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const { email, password, firstName, lastName, phone, whatsapp, city, country } = req.body;

    if (await prisma.user.findUnique({ where: { email } }))
      return res.status(409).json({ success: false, message: "Cet email est déjà utilisé." });

    const hashed = await bcrypt.hash(password, 12);
    const slug   = await generateSlug(firstName, lastName, city);

    const user = await prisma.user.create({
      data: { email, password: hashed, firstName, lastName, phone, whatsapp, city, country, slug },
    });

    res.status(201).json({ success: true, message: "Compte créé !", token: genToken(user.id), user: { ...fmt(user), isAdmin: isAdmin(user.email) } });
  } catch (e) { next(e); }
};

const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ success: false, message: "Email ou mot de passe incorrect." });

    res.json({ success: true, token: genToken(user.id), user: { ...fmt(user), isAdmin: isAdmin(user.email) } });
  } catch (e) { next(e); }
};

const getMe = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { _count: { select: { listings: true } } },
    });
    res.json({ success: true, user: { ...fmt(user), listingsCount: user._count.listings, isAdmin: isAdmin(user.email) } });
  } catch (e) { next(e); }
};

// Mise à jour du profil — nom (firstName, lastName) non modifiable car utilisé dans les liens (slug)
const updateProfile = async (req, res, next) => {
  try {
    const { phone, whatsapp, messenger, city, country, bio, avatar } = req.body;
    const data = { phone, whatsapp, messenger, city, country, bio };
    if (avatar === "" || avatar === null) {
      const current = await prisma.user.findUnique({ where: { id: req.user.id }, select: { avatar: true } });
      if (current?.avatar) {
        const oldPath = path.join(__dirname, "../uploads", current.avatar.replace("/uploads/", ""));
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      data.avatar = null;
    }
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data,
    });
    res.json({ success: true, user: { ...fmt(user), isAdmin: isAdmin(user.email) } });
  } catch (e) { next(e); }
};

module.exports = { register, login, getMe, updateProfile };