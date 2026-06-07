const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  addComment,
} = require("../controllers/postController");

/*
  @route   GET /api/posts
  @access  Public
*/
router.get("/", getPosts);

/*
  @route   GET /api/posts/:id
  @access  Public
*/
router.get("/:id", getPostById);

/*
  @route   POST /api/posts
  @access  Private
*/
router.post("/", auth, createPost);

/*
  @route   PUT /api/posts/:id
  @access  Private
*/
router.put("/:id", auth, updatePost);

/*
  @route   DELETE /api/posts/:id
  @access  Private
*/
router.delete("/:id", auth, deletePost);

/*
  @route   POST /api/posts/:id/comment
  @access  Private
*/
router.post("/:id/comment", auth, addComment);

module.exports = router;