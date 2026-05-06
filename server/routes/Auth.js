const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')
const { PrismaPg } = require('@prisma/adapter-pg')
require('dotenv').config()

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

const SECRET = process.env.JWT_SECRET || 'secret123'

// Register
router.post('/register', async (req, res) => {
  const { email, password } = req.body
  const hashed = await bcrypt.hash(password, 10)
  try {
    const user = await prisma.user.create({
      data: { email, password: hashed }
    })
    res.json({ message: 'მომხმარებელი შეიქმნა', userId: user.id })
  } catch (e) {
    res.status(400).json({ error: 'ეს email უკვე გამოყენებულია' })
  }
})

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(400).json({ error: 'მომხმარებელი არ მოიძებნა' })

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return res.status(400).json({ error: 'არასწორი პაროლი' })

  const token = jwt.sign({ userId: user.id, role: user.role }, SECRET, { expiresIn: '7d' })
  res.json({ token, role: user.role })
})

module.exports = router