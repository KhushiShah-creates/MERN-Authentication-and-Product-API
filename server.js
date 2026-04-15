const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// Static folder
app.use("/uploads", express.static("uploads"));

// Payment API
app.post("/api/payment", (req, res) => {
  const { amount } = req.body;

  if (amount > 0) {
    res.json({ status: "success", amount });
  } else {
    res.status(400).json({ status: "failed" });
  }
});

// Home
app.get("/", (req, res) => {
  res.send("API Running");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});