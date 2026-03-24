const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
   const authHeader = req.header("Authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  // If no token is provided, deny access
   // If no token or invalid placeholder, deny access
  if (!token || token === "null" || token === "undefined") {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    // Verify and decode the token using the JWT secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request object for downstream access
    req.user = decoded;

    // Continue to next middleware or route handler
    next();
  } catch (err) {
    // If token is invalid or expired, deny access
     return res.status(401).json({ message: "Token is not valid" });
  }
};

// Export the middleware under a named key
module.exports = { verifyToken };
