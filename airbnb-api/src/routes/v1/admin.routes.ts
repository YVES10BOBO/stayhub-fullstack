import { Router } from "express";
import {
  approveListing,
  getAdminStats,
  getPendingListings,
  rejectListing
} from "../../controllers/admin.controller.js";
import { authenticate, requireAdmin } from "../../middlewares/auth.middleware.js";

const router = Router();

router.use(authenticate, requireAdmin);

router.get("/stats", getAdminStats);
router.get("/listings/pending", getPendingListings);
router.patch("/listings/:id/approve", approveListing);
router.patch("/listings/:id/reject", rejectListing);

export default router;
