const express = require('express')
const router = express.Router()
const store = require('../data/memoryStore')

router.post('/v1/users', (req, res) => {
  const body = req.body || {}
  const created = store.create(body)
  res.status(201).json(created)
})

router.get('/v1/users/:id', (req, res) => {
  const item = store.get(req.params.id)
  if (!item) return res.status(404).json({ error: 'Not found' })
  res.json(item)
})

router.put('/v1/users/:id', (req, res) => {
  const updated = store.update(req.params.id, req.body || {})
  if (!updated) return res.status(404).json({ error: 'Not found' })
  res.json(updated)
})

router.get('/v1/users', (req, res) => {
  res.json(store.list())
})

module.exports = router