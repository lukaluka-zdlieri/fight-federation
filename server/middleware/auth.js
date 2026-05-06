const jwt = require('jsonwebtoken')
const SECRET = process.env.JWT_SECRET || 'secret123'

function requireAuth(req, res, next) {
  const header = req.headers.authorization
  if (!header) return res.status(401).json({ error: 'Token არ არის' })

  const token = header.split(' ')[1]
  try {
    const decoded = jwt.verify(token, SECRET)
    req.user = decoded
    next()
  } catch {
    res.status(401).json({ error: 'არასწორი token' })
  }
}

function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'მხოლოდ admin-ისთვის' })
  }
  next()
}

module.exports = { requireAuth, requireAdmin }