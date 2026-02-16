const express = require("express")
const jwt = require("jsonwebtoken")

const router = express.Router()
const SECRET = "PAYROLL_SECRET_KEY"

/**
 * HR Login
 * POST /api/auth/login
 */
router.post("/login", (req, res) => {
  const { username, password } = req.body

  // Demo validation (normally from DB)
  if (username === "hradmin" && password === "password123") {
    const token = jwt.sign(
      { userId: "HR001", role: "HR" },
      SECRET,
      { expiresIn: "1d" }
    )

    return res.json({ token })
  }

  res.status(401).send("Invalid credentials")
})

module.exports = router
