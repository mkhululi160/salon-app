import Booking from "../models/Booking.js";

export const joinQueue = async (req, res) => {
  const count = await Booking.countDocuments({
    salonId: req.body.salonId,
    status: "waiting"
  });

  const booking = await Booking.create({
    ...req.body,
    userId: req.user.id,
    position: count + 1
  });

  req.io.to(req.body.salonId).emit("queue-updated");
  res.json(booking);
};
