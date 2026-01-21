const mongoose = require("mongoose");

const prodectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "prodect name must be provided"],
  },
  price: {
    type: Number,
    required: [true, "prodect price must be provided"],
  },
  featured: {
    type: Boolean,
    default: false,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  creatAt: {
    type: Date,
    default: Date.now(),
  },
  company: {
    type: String,
    // enum: ["ikea", "liddy", "caressa", "marcos"],
    enum: {
      values: ["ikea", "liddy", "caressa", "marcos"],
      message: "{VALUE} IS NOT SUPORT",
    },
  },
});

module.exports = mongoose.model("products", prodectSchema);
