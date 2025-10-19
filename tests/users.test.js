const request = require('supertest')
const app = require('../src/app')
const store = require('../src/data/memoryStore')

beforeEach(() => {
  store.clear()
})

describe('User Service', () => {
  it('creates a user', async () => {
    const res = await request(app).post('/v1/users').send({ name: 'Alice', email: 'alice@example.com' })
    expect(res.status).toBe(201)
    expect(res.body.id).toBeDefined()
    expect(res.body.name).toBe('Alice')
  })

  it('returns 404 for missing user', async () => {
    const res = await request(app).get('/v1/users/999')
    expect(res.status).toBe(404)
    expect(res.body.error).toBeDefined()
  })
})