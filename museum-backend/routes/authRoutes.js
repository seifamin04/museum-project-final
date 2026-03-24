const express = require("express");
const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

// Registration route
router.post("/register", authController.register);

// Login route
router.post("/login", authController.login);

// Protected route (this will require authentication)
router.get("/protected", authMiddleware.verifyToken, authController.protected);

// Logout route
router.post("/logout", authController.logout);

module.exports = router;
