require("../db")
const { Worker } = require("@temporalio/worker")
const activities = require("./activities")

async function start() {
  const worker = await Worker.create({
    workflowsPath: require.resolve("./workflows"),
    activities,
    taskQueue: "salary-task-queue"
  })

  await worker.run()
}

start()
