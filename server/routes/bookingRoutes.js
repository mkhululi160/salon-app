import express from "express";
import auth from "../middleware/auth.js";
import Booking from "../models/Booking.js";

const router = express.Router();

// Get salon queue
router.get("/salon/:salonId", async (req, res) => {
  const queue = await Booking.find({
    salonId: req.params.salonId,
    status: "waiting"
  }).sort("createdAt");

  res.json(queue);
});

// Complete booking (owner)
router.put("/:id/complete", auth, async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: "completed" },
    { new: true }
  );

  // Recalculate positions
  const remaining = await Booking.find({
    salonId: booking.salonId,
    status: "waiting"
  }).sort("createdAt");

  await Promise.all(
    remaining.map((b, i) => {
      b.position = i + 1;
      return b.save();
    })
  );

  req.io.to(booking.salonId.toString()).emit("queue-updated");
  res.json({ success: true });
});

export default router;
