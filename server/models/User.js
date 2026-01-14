import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, unique: true },
  role: { type: String, enum: ["customer", "owner"], default: "customer" }
});

export default mongoose.model("User", UserSchema);
