const express = require('express')
const app = express()

app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'Fight Federation API მუშაობს! 🥊' })
})

app.listen(3000, () => {
  console.log('სერვერი პორტ 3000-ზე გაეშვა')
})