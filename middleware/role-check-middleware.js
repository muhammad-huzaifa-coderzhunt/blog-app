const jwt = require("jsonwebtoken");
const { User } = require("../models/user");
require("dotenv").config();
const isAdmin = async (req, res, next) => {
    const token = req.header("Authorization");
    if (!token) {
      return res.status(401).json({ error: "Unauthorized" });
    }
   const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const {email} = decoded
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    if (user.role !== "admin") {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
  
  
  module.exports = { isAdmin };