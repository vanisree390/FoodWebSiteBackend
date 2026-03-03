// models/FoodItem.js
const mongoose = require("mongoose");

const FoodItemSchema = new mongoose.Schema({
  categoryName: String,
  foodName: String,
  img: String,
  description: String,
  options: [
    {
      half: Number,
      full: Number
    }
  ]
});

module.exports = mongoose.model("FoodItem", FoodItemSchema);