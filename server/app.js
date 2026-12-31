require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

// Authentication routes
const authRoutes = require("./routes/authRoutes");

// Product routes
const productRoutes = require("./routes/productRoutes");

// Category routes
const categoryRoutes = require("./routes/categoryRoutes");

app.get("/", (req, res) => {
  res.json({
    message: "E-commerce API is running successfully!",
  });
});

// Connect API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

module.exports = app;
