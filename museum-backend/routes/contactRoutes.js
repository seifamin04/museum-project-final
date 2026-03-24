const express = require("express");
const router = express.Router();
const { sendMessage, getMessages, deleteMessage } = require("../controllers/contactController");
const { verifyToken } = require("../middlewares/authMiddleware");

router.post("/send", verifyToken, sendMessage);
router.get("/messages", verifyToken, getMessages);
router.delete("/message/:id", verifyToken, deleteMessage);

module.exports = router;
