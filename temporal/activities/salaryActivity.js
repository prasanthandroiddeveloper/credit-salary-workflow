const Salary = require("../../models/Salary");

async function saveSalary(data) {
  const netPay = data.basic + data.hra + data.allowance - data.deductions;

  const salary = await Salary.create({
    userId: data.userId,
    month: data.month,
    netPay,
    status: "PROCESSING",   // initially processing
    email: data.email
  });

  return salary;
}

async function markSalaryCredited(id) {
  await Salary.updateOne(
    { _id: id },
    { status: "CREDITED" }
  );
}

async function markSalaryFailed(id) {
  await Salary.updateOne(
    { _id: id },
    { status: "FAILED" }
  );
}

module.exports = {
  saveSalary,
  markSalaryCredited,
  markSalaryFailed
};
