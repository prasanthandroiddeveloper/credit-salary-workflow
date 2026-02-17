require("../db")
const { Worker } = require("@temporalio/worker")
const { saveSalary } = require("./activities/salaryActivity");
const { sendSalaryEmail } = require("./activities/emailActivity");

async function start() {
  const worker = await Worker.create({
    workflowsPath: require.resolve("./workflows"),
    activities: { saveSalary, sendSalaryEmail },
    taskQueue: "salary-task-queue"
  })

  await worker.run()
}

start()
