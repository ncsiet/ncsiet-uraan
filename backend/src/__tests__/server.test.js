import { describe, test, expect } from '@jest/globals';
import request from 'supertest';
import app from '../app.js';

describe('Server Health Check', () => {
  test('GET / should return welcome message', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toBe('Welcome to MPDSI API');
  });

  test('server should respond with JSON', async () => {
    const response = await request(app).get('/');

    expect(response.headers['content-type']).toMatch(/json/);
  });

  test('server should handle 404 for unknown routes', async () => {
    const response = await request(app).get('/nonexistent-route');

    expect(response.status).toBe(404);
  });
});
