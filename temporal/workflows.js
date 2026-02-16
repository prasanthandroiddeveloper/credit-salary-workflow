const { proxyActivities } = require("@temporalio/workflow")

const { saveSalary, sendEmail, markSalaryFailed } = proxyActivities({
  startToCloseTimeout: "1 minute",
  retry: { maximumAttempts: 3 }
})

exports.creditSalary = async (data) => {
  let salary
  try {
    salary = await saveSalary(data)
    await sendEmail(salary)
    return "DONE"
  } catch (err) {
    if (salary) {
      await markSalaryFailed(salary._id)
    }
    throw err
  }
}
