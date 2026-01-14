import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const login = async (req, res) => {
  const { phone, name } = req.body;
  let user = await User.findOne({ phone });

  if (!user) user = await User.create({ phone, name });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token, user });
};
