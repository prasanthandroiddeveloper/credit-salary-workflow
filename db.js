const mongoose = require("mongoose");

// Connect to local MongoDB
mongoose.connect("mongodb://localhost:27017/crmdb")
  .then(() => console.log("Connected to MongoDB - crmdb"))
  .catch(err => console.log("MongoDB connection error:", err));
