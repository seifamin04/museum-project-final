const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const authMiddleware = require("../middlewares/authMiddleware");

// Booking routes
router.post("/book", authMiddleware.verifyToken, bookingController.bookTicket);
router.get("/bookings", authMiddleware.verifyToken, bookingController.getAllBookings);

// CRUD routes (protected)
router.get("/:id", authMiddleware.verifyToken, bookingController.getBookingById);
router.put("/:id", authMiddleware.verifyToken, bookingController.updateBooking);
router.delete("/:id", authMiddleware.verifyToken, bookingController.deleteBooking);

module.exports = router;
