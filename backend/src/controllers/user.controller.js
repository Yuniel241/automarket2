const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Profil public vendeur — accessible par slug (/vendeur/jean-auto-abidjan) ou par id
const getPublicProfile = async (req, res, next) => {
  try {
    const { identifier } = req.params; // peut être un slug (string) ou un id (number)
    const isId = /^\d+$/.test(identifier);

    const user = await prisma.user.findFirst({
      where: isId ? { id: parseInt(identifier) } : { slug: identifier },
      select: {
        id: true, firstName: true, lastName: true,
        phone: true, whatsapp: true, messenger: true,
        city: true, country: true, bio: true, avatar: true,
        slug: true, isVerified: true, createdAt: true,
        _count: { select: { listings: true } },
        listings: {
          where: { status: "ACTIVE" },
          include: { images: { where: { isPrimary: true }, take: 1 } },
          orderBy: { createdAt: "desc" },
          take: 20,
        },
      },
    });

    if (!user)
      return res.status(404).json({ success: false, message: "Vendeur introuvable." });

    res.json({ success: true, data: user });
  } catch (e) { next(e); }
};

module.exports = { getPublicProfile };