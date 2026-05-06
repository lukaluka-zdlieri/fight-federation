const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

const fightersRouter = require('./routes/fighters')
app.use('/fighters', fightersRouter)

const fightsRouter = require('./routes/fights')
app.use('/fights', fightsRouter)

const authRouter = require('./routes/Auth')
app.use('/auth', authRouter)

app.get('/', (req, res) => {
  res.json({ message: 'Fight Federation API მუშაობს! 🥊' })
})

app.listen(3000, () => {
  console.log('სერვერი პორტ 3000-ზე გაეშვა')
})