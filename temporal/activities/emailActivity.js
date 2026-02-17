const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "fromemail@gmail.com",
    pass: "USE APP PASSWORD"
  }
});

async function sendSalaryEmail(salary) {
  const mail = {
    from: "fromemail@gmail.com",
    to: "toemail@gmail.com",
    subject: `Salary credited for ${salary.month}`,
    text: `Your salary of ₹${salary.netPay} has been credited`
  };

  await transporter.sendMail(mail);
}

module.exports = { sendSalaryEmail };
