require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./db'); // Your MongoDB connection
const cors = require('cors');
const foodRoutes = require('./Routes/foodData'); // Menu JSON route

const app = express(); // Must be before app.use

// Middleware
app.use(express.json());

// CORS for React frontend
app.use(cors({
  origin: "http://localhost:5173"
}));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/foodData', foodRoutes); // Menu JSON
app.use('/api', require("./Routes/CreateUser")); // User routes
//app.use("/api", require("./routes/CreateOrder"));
const createOrderRoute = require("./Routes/CreateOrder");
app.use("/api", createOrderRoute);



// Test Route
app.get("/", (req, res) => {
    res.send("Backend Working");
  });
  
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));