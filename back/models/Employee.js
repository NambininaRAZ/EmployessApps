const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  address: String,
  salary: Number,
  sanction: String
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);
