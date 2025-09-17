const express = require('express');
const { connectDB } = require('./config/db');
const uploadRoute = require('./controller/route.upload');
require('dotenv').config()
const authRoute = require('./controller/auth');
const blogRoute = require('./controller/blog-apis');
const passwordResetRoutes = require('./controller/reset-request');
const passwordResetController = require('./controller/reset.password')

const app = express()
app.use(express.json());
app.use("/api/auth", authRoute)
app.use("/api/passwords", passwordResetRoutes);
app.use("/api/passwords", passwordResetController);
app.use("/api/users", uploadRoute)
app.use("/api/blogs", blogRoute)

const port = process.env.PORT||3000
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});

connectDB();



 