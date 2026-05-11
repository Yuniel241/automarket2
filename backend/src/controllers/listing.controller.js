const { PrismaClient } = require("@prisma/client");
const { validationResult } = require("express-validator");
const fs   = require("fs");
const path = require("path");
const prisma = new PrismaClient();

// ===========================
// LISTE + FILTRES + PAGINATION
// ===========================
const getListings = async (req, res, next) => {
  try {
    const {
      brand, model, yearMin, yearMax, priceMin, priceMax,
      city, country, fuel, transmission, condition,
      listingType, keyword,
      page = 1, limit = 12,
      sortBy = "createdAt", sortOrder = "desc",
    } = req.query;

    const where = {
      status: "ACTIVE",
      ...(brand       && { brand: { contains: brand } }),
      ...(model       && { model: { contains: model } }),
      ...(city        && { city: { contains: city } }),
      ...(country     && { country }),
      ...(fuel        && { fuel }),
      ...(transmission && { transmission }),
      ...(condition   && { condition }),
      ...(listingType && { listingType }),
      ...((yearMin || yearMax) && { year: {
        ...(yearMin && { gte: parseInt(yearMin) }),
        ...(yearMax && { lte: parseInt(yearMax) }),
      }}),
      ...((priceMin || priceMax) && { price: {
        ...(priceMin && { gte: parseFloat(priceMin) }),
        ...(priceMax && { lte: parseFloat(priceMax) }),
      }}),
      ...(keyword && { OR: [
        { title:       { contains: keyword } },
        { description: { contains: keyword } },
        { brand:       { contains: keyword } },
        { model:       { contains: keyword } },
        { city:        { contains: keyword } },
      ]}),
    };

    const total    = await prisma.listing.count({ where });
    const listings = await prisma.listing.findMany({
      where,
      include: {
        images: { where: { isPrimary: true }, take: 1 },
        user:   { select: { id: true, firstName: true, lastName: true, city: true, slug: true, isVerified: true, avatar: true } },
      },
      orderBy: { [sortBy]: sortOrder },
      skip: (parseInt(page) - 1) * parseInt(limit),
      take: parseInt(limit),
    });

    res.json({
      success: true, data: listings,
      pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) },
    });
  } catch (e) { next(e); }
};

// ===========================
// DÉTAIL
// ===========================
const getListingById = async (req, res, next) => {
  try {
    const listing = await prisma.listing.findFirst({
      where: { id: parseInt(req.params.id), status: { not: "DELETED" } },
      include: {
        images: { orderBy: { order: "asc" } },
        user: {
          select: {
            id: true, firstName: true, lastName: true,
            phone: true, whatsapp: true, messenger: true,
            city: true, country: true, bio: true, avatar: true,
            slug: true, isVerified: true, createdAt: true,
            _count: { select: { listings: true } },
          },
        },
      },
    });

    if (!listing)
      return res.status(404).json({ success: false, message: "Annonce introuvable." });

    await prisma.listing.update({ where: { id: listing.id }, data: { views: { increment: 1 } } });

    res.json({ success: true, data: listing });
  } catch (e) { next(e); }
};

// ===========================
// CRÉER
// ===========================
const createListing = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const {
      title, description, price, currency, listingType, pricePeriod,
      brand, model, year, mileage, fuel, transmission, condition,
      color, doors, seats, power, city, country, videoUrl,
    } = req.body;

    const isLocation = listingType === "LOCATION_COURTE" || listingType === "LOCATION_LONGUE";
    const period = isLocation && pricePeriod ? pricePeriod : null;

    const listing = await prisma.listing.create({
      data: {
        title, description,
        price: parseFloat(price),
        currency: currency || "XOF",
        listingType: listingType || "VENTE",
        pricePeriod: period,
        brand, model,
        year: parseInt(year),
        mileage: parseInt(mileage),
        fuel, transmission,
        condition: condition || "BON",
        color,
        doors:  doors  ? parseInt(doors)  : null,
        seats:  seats  ? parseInt(seats)  : null,
        power:  power  ? parseInt(power)  : null,
        city,
        country: country || "CI",
        videoUrl: videoUrl || null,
        userId: req.user.id,
      },
    });

    if (req.files?.length) {
      await prisma.image.createMany({
        data: req.files.map((f, i) => ({
          url: `/uploads/${f.filename}`,
          filename: f.filename,
          isPrimary: i === 0,
          order: i,
          listingId: listing.id,
        })),
      });
    }

    const full = await prisma.listing.findUnique({ where: { id: listing.id }, include: { images: true } });
    res.status(201).json({ success: true, message: "Annonce publiée !", data: full });
  } catch (e) { next(e); }
};

// ===========================
// MODIFIER
// ===========================
const updateListing = async (req, res, next) => {
  try {
    const existing = await prisma.listing.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!existing) return res.status(404).json({ success: false, message: "Introuvable." });
    if (existing.userId !== req.user.id) return res.status(403).json({ success: false, message: "Accès refusé." });

    const {
      title, description, price, currency, listingType, status, pricePeriod,
      brand, model, year, mileage, fuel, transmission, condition,
      color, doors, seats, power, city, country, videoUrl,
    } = req.body;

    const isLocation = listingType === "LOCATION_COURTE" || listingType === "LOCATION_LONGUE";
    const periodValue = !isLocation ? null : (pricePeriod || null);

    const listing = await prisma.listing.update({
      where: { id: parseInt(req.params.id) },
      data: {
        title, description,
        price: price ? parseFloat(price) : undefined,
        currency, listingType, status,
        pricePeriod: periodValue,
        brand, model,
        year:    year    ? parseInt(year)    : undefined,
        mileage: mileage ? parseInt(mileage) : undefined,
        fuel, transmission, condition, color,
        doors:  doors  ? parseInt(doors)  : undefined,
        seats:  seats  ? parseInt(seats)  : undefined,
        power:  power  ? parseInt(power)  : undefined,
        city, country, videoUrl,
      },
      include: { images: true },
    });

    res.json({ success: true, data: listing });
  } catch (e) { next(e); }
};

// ===========================
// SUPPRIMER
// ===========================
const deleteListing = async (req, res, next) => {
  try {
    const listing = await prisma.listing.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { images: true },
    });
    if (!listing) return res.status(404).json({ success: false, message: "Introuvable." });
    if (listing.userId !== req.user.id) return res.status(403).json({ success: false, message: "Accès refusé." });

    listing.images.forEach(({ filename }) => {
      const p = path.join(__dirname, "../uploads", filename);
      if (fs.existsSync(p)) fs.unlinkSync(p);
    });

    await prisma.listing.delete({ where: { id: listing.id } });
    res.json({ success: true, message: "Annonce supprimée." });
  } catch (e) { next(e); }
};

// ===========================
// MES ANNONCES
// ===========================
const getMyListings = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const where = { userId: req.user.id, ...(status && { status }) };
    const total = await prisma.listing.count({ where });
    const listings = await prisma.listing.findMany({
      where,
      include: { images: { where: { isPrimary: true }, take: 1 } },
      orderBy: { createdAt: "desc" },
      skip: (parseInt(page) - 1) * parseInt(limit),
      take: parseInt(limit),
    });
    res.json({ success: true, data: listings, pagination: { total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) } });
  } catch (e) { next(e); }
};

// ===========================
// MARQUES DISPONIBLES
// ===========================
const getBrands = async (req, res, next) => {
  try {
    const brands = await prisma.listing.groupBy({
      by: ["brand"], where: { status: "ACTIVE" },
      _count: { brand: true }, orderBy: { brand: "asc" },
    });
    res.json({ success: true, data: brands.map((b) => ({ brand: b.brand, count: b._count.brand })) });
  } catch (e) { next(e); }
};

module.exports = { getListings, getListingById, createListing, updateListing, deleteListing, getMyListings, getBrands };