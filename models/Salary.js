const mongoose = require("mongoose")

const SalarySchema = new mongoose.Schema({
  userId: String,
  month: String,
  basic: Number,
  hra: Number,
  allowance: Number,
  deductions: Number,
  netPay: Number,
  status: String
})

module.exports = mongoose.model("Salary", SalarySchema)
