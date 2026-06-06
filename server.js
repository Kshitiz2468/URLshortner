const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/", urlRoutes);

// Test Route
//app.get("/", (req, res) => {
  //res.send("URL Shortener API Running...");
//});

// Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});