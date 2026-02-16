require("../db")
const express = require("express")
const { Connection, Client } = require("@temporalio/client")
const { verifyHR } = require("./auth")
const authRoutes = require("./authRoutes")
const User = require("../models/User");


const app = express()
app.use(express.json())
app.use("/api/auth", authRoutes)


app.post("/api/payroll/credit-salary",verifyHR, async (req, res) => {
  const connection = await Connection.connect()
  const client = new Client({ connection })

  const { userId, month } = req.body
  // Check User exists
  const user = await User.findOne({ userId });
  console.log(user,"user")
   if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

   // Check email exists
  if (!user.email) {
    return res.status(400).json({ error: "User has no email" });
  }
  // Email must be valid
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(user.email)) {
  return res.status(400).json({ error: "User has invalid email" });
  } 
   
  // Check active
  if (!user.active) {
    return res.status(400).json({ error: "User is inactive" });
  }

  await client.workflow.start("creditSalary", {
    workflowId: `salary-${userId}-${month}`,
    taskQueue: "salary-task-queue",
    args: [req.body]
  })

  res.send({ message: "Salary processing started" })
})

app.listen(3000, () => console.log("API running on 3000"))
