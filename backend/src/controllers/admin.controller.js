const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// GET /api/admin/summary
const getSummary = async (req, res, next) => {
  try {
    const [userCount, listingCount, groupedByStatus, totalViewsAgg, convCount, msgCount] =
      await Promise.all([
        prisma.user.count(),
        prisma.listing.count({ where: { status: { not: "DELETED" } } }),
        prisma.listing.groupBy({
          by: ["status"],
          _count: { _all: true },
        }),
        prisma.listing.aggregate({
          _sum: { views: true },
        }),
        prisma.conversation.count(),
        prisma.message.count(),
      ]);

    const statusCounts = groupedByStatus.reduce((acc, row) => {
      acc[row.status] = row._count._all;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        userCount,
        listingCount,
        statusCounts,
        totalViews: totalViewsAgg._sum.views || 0,
        conversationCount: convCount,
        messageCount: msgCount,
      },
    });
  } catch (e) {
    next(e);
  }
};

// GET /api/admin/users
const getUsersOverview = async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        city: true,
        country: true,
        createdAt: true,
        _count: { select: { listings: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    res.json({ success: true, data: users });
  } catch (e) {
    next(e);
  }
};

module.exports = { getSummary, getUsersOverview };

