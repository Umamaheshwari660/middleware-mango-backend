const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// ✅ Custom middleware (logger)
app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});

// ✅ MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/middlewareDB") // change DB name if you want
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error(" MongoDB connection error:", err));

// Route: Add user
app.post("/users", async (req, res, next) => {
  try {
    const user = new User({ name: req.body.name });
    await user.save();
    res.json({ message: "User added", user });
  } catch (err) {
    next(err); // pass error to error-handling middleware
  }
});

// Route: Get all users
app.get("/users", async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// ✅ Error-handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
