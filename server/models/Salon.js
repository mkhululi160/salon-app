import mongoose from "mongoose";

const SalonSchema = new mongoose.Schema({
  ownerId: mongoose.Schema.Types.ObjectId,
  name: String,
  services: [{ name: String, duration: Number }],
  isOpen: Boolean
});

export default mongoose.model("Salon", SalonSchema);
