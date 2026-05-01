const express = require('express')
const router = express.Router()
const prisma = require('../prisma')
//ახალი ბრძოლების დამატება, ბრძოლის განახლება და წაშლა
// POST /fights - ახალი ბრძოლა
router.post('/', async (req, res) => {
  try {
    const { fighterId, opponentId, winnerId, method, round, date } = req.body
    const fight = await prisma.fight.create({
      data: {
        fighterId,
        opponentId,
        winnerId: winnerId || null,
        method,
        round: round || null,
        date: new Date(date)
      }
    })
    res.status(201).json(fight)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: error.message })
  }
})

// PUT /fights/:id - ბრძოლის განახლება
router.put('/:id', async (req, res) => {
  try {
    const { fighterId, opponentId, winnerId, method, round, date } = req.body
    const fight = await prisma.fight.update({
      where: { id: parseInt(req.params.id) },
      data: {   fighterId, opponentId, winnerId: winnerId || null, method, round: round || null, date: new Date(date) } 
    })
    res.json(fight)
  } catch (error) {
    res.status(500).json({ error: 'სერვერის შეცდომა' })
  } 
})

// DELETE /fights/:id - ბრძოლის წაშლა
router.delete('/:id', async (req, res) => {
  try {
    await prisma.fight.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ message: 'ბრძოლა წაიშალა' })
  } catch (error) {
    res.status(500).json({ error: 'სერვერის შეცდომა' })
  }
})
module.exports = router
