import { afterEach, describe, expect, it, vi } from 'vitest'
import request from 'supertest'
import app from '../src/app.js'

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('Quotes API', () => {
  it('returns a list of quotes', async () => {
    const response = await request(app).get('/api/quotes')

    expect(response.status).toBe(200)
    expect(response.body).toHaveLength(5)
  })

  it('returns a quote by ID', async () => {
    const response = await request(app).get('/api/quotes/1')

    expect(response.status).toBe(200)
    expect(response.body).toMatchObject({ id: 1, category: 'coding' })
  })

  it('returns 404 for a missing quote', async () => {
    const response = await request(app).get('/api/quotes/999')

    expect(response.status).toBe(404)
    expect(response.body).toEqual({ error: 'Quote not found' })
  })

  it('returns the default welcome message when no environment value is set', async () => {
    vi.stubEnv('WELCOME_MESSAGE', undefined)

    const response = await request(app).get('/')

    expect(response.status).toBe(200)
    expect(response.body).toEqual({ message: 'Bem-vindo à API de citações!' })
  })

  it('returns the configured welcome message', async () => {
    vi.stubEnv('WELCOME_MESSAGE', 'Welcome to the API!')

    const response = await request(app).get('/')

    expect(response.status).toBe(200)
    expect(response.body).toEqual({ message: 'Welcome to the API!' })
  })
})
