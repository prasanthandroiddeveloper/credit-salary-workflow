const express = require("express")
const jwt = require("jsonwebtoken")
const refreshStore = require("./refreshStore");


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
      { expiresIn: "10m" }
    )
    
    const refreshToken = uuidv4();
    refreshStore.add(refreshToken);

    return res.json({ accessToken, refreshToken });
  }

  res.status(401).send("Invalid credentials")
})

module.exports = router
