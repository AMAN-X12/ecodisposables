const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  packSize: String,  
  price: Number,
  image: String  
});

module.exports = mongoose.model("Product", productSchema);