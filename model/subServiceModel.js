const mongoose = require("mongoose");

const subServiceSchema = new mongoose.Schema({
  subSname: {
    type: String,
    required: true,
  },
  sname: {
    type: String,
    required: true,
  },
  subdesc: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("subservices", subServiceSchema);
