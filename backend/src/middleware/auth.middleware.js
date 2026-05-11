const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer "))
      return res.status(401).json({ success: false, message: "Token manquant." });

    const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, firstName: true, lastName: true, slug: true },
    });
    if (!user)
      return res.status(401).json({ success: false, message: "Utilisateur introuvable." });

    req.user = user;
    next();
  } catch (e) {
    const msg = e.name === "TokenExpiredError" ? "Token expiré." : "Token invalide.";
    res.status(401).json({ success: false, message: msg });
  }
};

const optionalAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) { req.user = null; return next(); }
    const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    req.user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, firstName: true, lastName: true },
    }) || null;
    next();
  } catch { req.user = null; next(); }
};

module.exports = { authMiddleware, optionalAuth };