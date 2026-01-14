import express from "express";
import authRoutes from "./authRoutes.js";
import salonRoutes from "./salonRoutes.js";
import bookingRoutes from "./bookingRoutes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/salons", salonRoutes);
router.use("/bookings", bookingRoutes);

export default router;
