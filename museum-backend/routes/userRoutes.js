const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middlewares/authMiddleware");

router.get("/user-dashboard", verifyToken, (req, res) => {
  res.json({ message: "Welcome to the user dashboard!" });
});

module.exports = router;
