const store = new Map()
let nextId = 1

function create(data) {
  const id = String(nextId++)
  const item = { id, status: 'active', ...data }
  store.set(id, item)
  return item
}

function get(id) {
  return store.get(String(id))
}

function update(id, data) {
  const existing = store.get(String(id))
  if (!existing) return null
  const updated = { ...existing, ...data, id: String(id) }
  store.set(String(id), updated)
  return updated
}

function list() {
  return Array.from(store.values())
}

function clear() {
  store.clear()
  nextId = 1
}

module.exports = { create, get, update, list, clear }