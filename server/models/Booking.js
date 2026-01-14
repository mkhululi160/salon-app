import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  salonId: mongoose.Schema.Types.ObjectId,
  service: String,
  status: { type: String, default: "waiting" },
  position: Number
}, { timestamps: true });

export default mongoose.model("Booking", BookingSchema);
