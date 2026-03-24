const User = require("../models/User");
const Booking = require("../models/Booking");

const bookTicket = async (req, res) => {
   const { firstName, lastName, phone, visitOption, childTicket, childQuantity } = req.body;
  const email = req.user.email; // Use authenticated user, never trust client
  if (!firstName || !lastName || !phone || !visitOption) {
  return res.status(400).json({ message: "First name, last name, phone, and visit option are required" });
}

if (firstName.trim().length < 2 || lastName.trim().length < 2) {
  return res.status(400).json({ message: "First name and last name must be at least 2 characters" });
}

if (!/^\d{11}$/.test(phone)) {
  return res.status(400).json({ message: "Phone number must be 11 digits" });
}

if (childTicket === true && (!childQuantity || childQuantity < 1)) {
  return res.status(400).json({ message: "Child quantity must be at least 1 when child ticket is selected" });
}

  try {
     const existingUser = await User.findOne({ email: req.user.email });
    if (!existingUser) {
      return res.status(400).json({ message: "User not found. Please sign up before booking." });
    }

    const booking = await Booking.create({
      user: existingUser._id,
      firstName,
      lastName,
      email,
      phone,
      visitOption,
      childTicket,
      childQuantity: childTicket ? childQuantity : 0,
    });

    res.status(201).json({ message: "Booking successful", booking });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllBookings = async (req, res) => {
  try {
    let bookings;

    if (req.user.role === "admin") {
      bookings = await Booking.find().populate("user", "username email role");
    } else {
      bookings = await Booking.find({ email: req.user.email }).populate("user", "username email role");
    }

    res.json(
      bookings.map((booking) => ({
        _id: booking._id,
        email: booking.email,
        visitOption: booking.visitOption,
        childTicket: booking.childTicket,
        childQuantity: booking.childTicket ? booking.childQuantity : 0,
      }))
    );
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get booking by ID
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("user", "username email role");
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (String(booking.user._id) !== String(req.user.id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update booking
const updateBooking = async (req, res) => {
  try {
   const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (String(booking.user) !== String(req.user.id) && req.user.role !== "admin") {
  return res.status(403).json({ message: "Access denied" });
}
    // Only allow updating these fields; never trust user/email from client
    const { firstName, lastName, phone, visitOption, childTicket, childQuantity } = req.body;
    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, phone, visitOption, childTicket, childQuantity },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete booking
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (String(booking.user) !== String(req.user.id) && req.user.role !== "admin") {
  return res.status(403).json({ message: "Access denied" });
}
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  bookTicket,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
};