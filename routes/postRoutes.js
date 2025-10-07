import express from "express";
import Post from "../models/post.js";

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.json({ message: "Post created successfully", post });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.get("/", async (req, res) => {
  const posts = await Post.find().populate("userId", "name email");
  res.json(posts);
});

export default router;