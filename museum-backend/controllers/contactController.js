

const User = require("../models/User");
const ContactMessage = require("../models/ContactMessage");

// Send message function
const sendMessage = async (req, res) => {
  const { name, message } = req.body;
  const email = req.user.email; // Use authenticated user, never trust client
  if (!message || !message.trim()) {
  return res.status(400).json({ message: "Message is required" });
}

if (name && name.trim().length < 2) {
  return res.status(400).json({ message: "Name must be at least 2 characters" });
}

if (message.trim().length < 5) {
  return res.status(400).json({ message: "Message must be at least 5 characters" });
}

  try {
    // Step 1: Check if user exists
   const existingUser = await User.findOne({ email: req.user.email });
    if (!existingUser) {
      return res.status(400).json({ message: "User not found. Please sign up first." });
    }

    // Step 2: Create and store message
    const contactMessage = await ContactMessage.create({
      user: existingUser._id,
       name: name || existingUser.username,
      email,
      message,
    });

    return res.status(201).json({ message: "Thanks for contacting us!", contactMessage });
  } catch (error) {
    console.error("Contact message error:", error);
    return res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// Get messages function
const getMessages = async (req, res) => {
  const email = req.user.email; // Use authenticated user, never trust client
  try {
   
const messages = await ContactMessage.find({ email }).populate('user', 'username email');
  
    
    return res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    return res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// Delete message function
const deleteMessage = async (req, res) => {
  const { id } = req.params;

  try {
    // Step 1: Find and delete the message by ID
    const message = await ContactMessage.findById(id);

    if (!message) {
      return res.status(404).json({ message: "Message not found." });
    }
 if (String(message.user) !== String(req.user.id)) {
      return res.status(403).json({ message: "Access denied" });
    }
    await ContactMessage.findByIdAndDelete(id);
    return res.status(200).json({ message: "Message deleted successfully." });
  } catch (error) {
    console.error("Error deleting message:", error);
    return res.status(500).json({ message: "Server error. Please try again later." });
  }
};

module.exports = { sendMessage, getMessages, deleteMessage };
