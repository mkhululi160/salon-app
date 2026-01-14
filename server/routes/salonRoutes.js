import express from "express";
import Salon from "../models/Salon.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const salon = await Salon.create({
    ...req.body,
    ownerId: req.user.id
  });
  res.json(salon);
});

router.get("/", async (_, res) => {
  res.json(await Salon.find({ isOpen: true }));
});

router.get("/owner", auth, async (req, res) => {
  res.json(await Salon.findOne({ ownerId: req.user.id }));
});

export default router;
