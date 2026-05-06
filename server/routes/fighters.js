const express = require('express')
const router = express.Router()
const prisma = require('../prisma')
const { requireAuth, requireAdmin } = require('../middleware/auth')

// GET /fighters - ყველა მებრძოლი
router.get('/', async (req, res) => {
  try {
    const fighters = await prisma.fighter.findMany()
    res.json(fighters)
  } catch (error) {
    res.status(500).json({ error: 'სერვერის შეცდომა' })
  }
})

// GET /fighters/:id - ერთი მებრძოლი + მისი ბრძოლები
router.get('/:id', async (req, res) => {
  try {
    const fighter = await prisma.fighter.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        fights: { include: { opponent: true } },
        fightAs: { include: { fighter: true } }
      }
    })
    if (!fighter) return res.status(404).json({ error: 'მებრძოლი ვერ მოიძებნა' })
    res.json(fighter)
  } catch (error) {
    res.status(500).json({ error: 'სერვერის შეცდომა' })
  }
})

// POST /fighters - მხოლოდ admin
router.post('/', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { name, weight, height, reach, country } = req.body
    const fighter = await prisma.fighter.create({
      data: { name, weight, height, reach, country }
    })
    res.status(201).json(fighter)
  } catch (error) {
    res.status(500).json({ error: 'სერვერის შეცდომა' })
  }
})

// PUT /fighters/:id - მხოლოდ admin
router.put('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { name, weight, height, reach, country } = req.body
    const fighter = await prisma.fighter.update({
      where: { id: parseInt(req.params.id) },
      data: { name, weight, height, reach, country }
    })
    res.json(fighter)
  } catch (error) {
    res.status(500).json({ error: 'სერვერის შეცდომა' })
  }
})

// DELETE /fighters/:id - მხოლოდ admin
router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await prisma.fighter.delete({
      where: { id: parseInt(req.params.id) }
    })
    res.json({ message: 'მებრძოლი წაიშალა' })
  } catch (error) {
    res.status(500).json({ error: 'სერვერის შეცდომა' })
  }
})

module.exports = router