// src/middleware/admin.middleware.js
// Middleware simple basé sur une liste d'emails admins dans ADMIN_EMAILS

const adminOnly = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Non authentifié." });
    }

    const raw = process.env.ADMIN_EMAILS || "";
    const admins = raw.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

    if (!admins.length) {
      return res.status(403).json({ success: false, message: "Zone admin non configurée." });
    }

    if (!admins.includes(req.user.email.toLowerCase())) {
      return res.status(403).json({ success: false, message: "Accès administrateur requis." });
    }

    next();
  } catch (e) {
    next(e);
  }
};

module.exports = { adminOnly };

