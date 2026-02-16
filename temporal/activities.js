const Salary = require("../models/Salary")
const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "Fromemail@gmail.com",      // your gmail
    pass: "Use APP PASSWORD"         // app password
  }
})

exports.saveSalary = async (data) => {
  const netPay =
    data.basic + data.hra + data.allowance - data.deductions

  return await Salary.create({
    ...data,
    netPay,
    status: "CREDITED"
  })
}

exports.sendEmail = async (salary) => {
  //console.log(`Email sent to ${salary.userId} for ${salary.month}`)
  const mail = {
    from: "FromEmail",
    to: "Toemail",    // or real user email from DB
    subject: `Salary credited for ${salary.month}`,
    text: `Your salary of ₹${salary.netPay} has been credited for ${salary.month}`
  }

  await transporter.sendMail(mail)

  //to simulate failure scenario
 // throw new Error("SMTP server down")
}

exports.markSalaryFailed = async (id) => {
  await Salary.updateOne({ _id: id }, { status: "FAILED" })
}
