import { describe, it, expect, beforeEach, vi } from 'vitest'
import { api } from './client'

// Mock fetch globally
const mockFetch = vi.fn()
global.fetch = mockFetch

describe('API Client - Alert Endpoints', () => {
  beforeEach(() => {
    mockFetch.mockClear()
    localStorage.clear()
    localStorage.setItem('access_token', 'test-token')
  })

  it('should get all alerts', async () => {
    const mockAlerts = [
      {
        _id: '507f1f77bcf86cd799439011',
        name: 'test-alert',
        description: 'Test description',
        status: 'active'
      }
    ]

    const mockResponse = {
      items: mockAlerts,
      limit: 20,
      has_more: false,
      next_cursor: null
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      headers: { get: (name: string) => name === 'content-length' ? '100' : null },
      json: async () => mockResponse
    })

    const result = await api.getAlerts()

    expect(result).toEqual(mockResponse)
  })

  it('should get alerts with name query', async () => {
    const mockResponse = {
      items: [],
      limit: 20,
      has_more: false,
      next_cursor: null
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      headers: { get: (name: string) => name === 'content-length' ? '100' : null },
      json: async () => mockResponse
    })

    await api.getAlerts({ name: 'test' })

    expect(mockFetch).toHaveBeenCalledWith(
      '/api/alert?name=test',
      expect.any(Object)
    )
  })

  it('should get a single alert', async () => {
    const mockAlert = {
      _id: '507f1f77bcf86cd799439011',
      name: 'test-alert'
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      headers: { get: (name: string) => name === 'content-length' ? '100' : null },
      json: async () => mockAlert
    })

    const result = await api.getAlert('507f1f77bcf86cd799439011')

    expect(result).toEqual(mockAlert)
  })
})