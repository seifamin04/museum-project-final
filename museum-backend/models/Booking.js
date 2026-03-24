const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  visitOption: { type: String, required: true },
  childTicket: { type: Boolean, default: false },
  childQuantity: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
