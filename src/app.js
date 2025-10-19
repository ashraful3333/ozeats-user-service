const express = require('express')
const app = express()
const users = require('./routes/users')

app.use(express.json())
app.use(users)
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

module.exports = app