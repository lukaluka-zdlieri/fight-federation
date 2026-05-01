const express = require('express')
const app = express()

app.use(express.json())

const fightersRouter = require('./routes/fighters')
app.use('/fighters', fightersRouter)

const fightsRouter = require('./routes/fights')
app.use('/fights', fightsRouter)

app.get('/', (req, res) => {
  res.json({ message: 'Fight Federation API მუშაობს! 🥊' })
})

app.listen(3000, () => {
  console.log('სერვერი პორტ 3000-ზე გაეშვა')
})