const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["Rights", "Scheme", "Helpline", "Organization"],
  },
  description: {
    type: String,
    required: true,
    minlength: 20,
    trim: true,
  },
  contactNumber: {
    type: String,
    trim: true,
    default: "",
  },
  websiteLink: {
    type: String,
    trim: true,
    default: "",
  },
  dateAdded: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Resource", resourceSchema);