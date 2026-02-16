const jwt = require("jsonwebtoken")

const SECRET = "PAYROLL_SECRET_KEY"

exports.verifyHR = (req, res, next) => {
  const header = req.headers["authorization"]

  if (!header) {
    return res.status(401).send("Token missing")
  }

  const token = header.replace("Bearer ", "")

  try {
    const decoded = jwt.verify(token, SECRET)

    if (decoded.role !== "HR" && decoded.role !== "ADMIN") {
      return res.status(403).send("Access denied")
    }

    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).send("Invalid token")
  }
}
