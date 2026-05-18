import type { NextFunction, Response } from "express";
import prisma from "../config/prisma.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";

export async function getPendingListings(_req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const listings = await prisma.listing.findMany({
      where: { status: "PENDING" },
      include: {
        host: { select: { id: true, name: true, email: true } },
        photos: { take: 1 },
        _count: { select: { bookings: true } }
      },
      orderBy: { createdAt: "asc" }
    });
    return res.json({ data: listings });
  } catch (error: unknown) {
    return next(error);
  }
}

export async function getAdminStats(_req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const [pending, approved, rejected, users, bookings] = await Promise.all([
      prisma.listing.count({ where: { status: "PENDING" } }),
      prisma.listing.count({ where: { status: "APPROVED" } }),
      prisma.listing.count({ where: { status: "REJECTED" } }),
      prisma.user.count(),
      prisma.booking.count()
    ]);
    return res.json({ pending, approved, rejected, users, bookings });
  } catch (error: unknown) {
    return next(error);
  }
}

export async function approveListing(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    if (!id) return res.status(404).json({ message: "Listing not found" });

    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    const updated = await prisma.listing.update({
      where: { id },
      data: { status: "APPROVED" },
      include: { host: { select: { name: true, email: true } } }
    });
    return res.json(updated);
  } catch (error: unknown) {
    return next(error);
  }
}

export async function rejectListing(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    if (!id) return res.status(404).json({ message: "Listing not found" });

    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    const updated = await prisma.listing.update({
      where: { id },
      data: { status: "REJECTED" },
      include: { host: { select: { name: true, email: true } } }
    });
    return res.json(updated);
  } catch (error: unknown) {
    return next(error);
  }
}
