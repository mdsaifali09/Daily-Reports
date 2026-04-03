const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  name: String,
  task: String,
  hours: Number,
  date: String
});

module.exports = mongoose.model("Report", reportSchema);