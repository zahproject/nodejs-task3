import express from "express";
import User from "../models/user.js";

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "User created successfully", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

export default router;