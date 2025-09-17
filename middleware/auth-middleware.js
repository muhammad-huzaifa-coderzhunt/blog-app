const jwt = require("jsonwebtoken");
require("dotenv").config();
function verifyToken(req, res, next) {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  jwt.verify(token, process.env.JWT_SECRET, function (err, decoded) {
    next();
  });
}

module.exports = {verifyToken};
