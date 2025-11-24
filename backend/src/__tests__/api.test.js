import { describe, test, expect, beforeAll, afterAll } from '@jest/globals';
import request from 'supertest';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from '../app.js';
import Example from '../models/Example.js';

dotenv.config({ path: '.env.test' });

describe('API Endpoints', () => {
  beforeAll(async () => {
    // Connect to test database
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI);
    }
    // Clear test data
    await Example.deleteMany({});
  });

  afterAll(async () => {
    // Clean up and disconnect
    await Example.deleteMany({});
    await mongoose.disconnect();
  });

  describe('GET /api/examples', () => {
    test('should return empty array initially', async () => {
      const response = await request(app).get('/api/examples');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(0);
    });
  });

  describe('POST /api/examples', () => {
    test('should create a new example', async () => {
      const newExample = {
        name: 'Test Example',
        description: 'This is a test'
      };

      const response = await request(app)
        .post('/api/examples')
        .send(newExample);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('_id');
      expect(response.body.name).toBe(newExample.name);
      expect(response.body.description).toBe(newExample.description);
    });

    test('should fail without required name field', async () => {
      const invalidExample = {
        description: 'Missing name field'
      };

      const response = await request(app)
        .post('/api/examples')
        .send(invalidExample);

      expect(response.status).toBe(400);
    });
  });

  describe('GET /api/examples/:id', () => {
    test('should return a single example', async () => {
      // Create an example first
      const example = await Example.create({
        name: 'Single Test',
        description: 'Testing single get'
      });

      const response = await request(app).get(`/api/examples/${example._id}`);

      expect(response.status).toBe(200);
      expect(response.body._id).toBe(example._id.toString());
      expect(response.body.name).toBe(example.name);
    });

    test('should return 404 for non-existent id', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app).get(`/api/examples/${fakeId}`);

      expect(response.status).toBe(404);
    });
  });

  describe('PUT /api/examples/:id', () => {
    test('should update an example', async () => {
      const example = await Example.create({
        name: 'Update Test',
        description: 'Original'
      });

      const updatedData = {
        name: 'Updated Test',
        description: 'Modified'
      };

      const response = await request(app)
        .put(`/api/examples/${example._id}`)
        .send(updatedData);

      expect(response.status).toBe(200);
      expect(response.body.name).toBe(updatedData.name);
      expect(response.body.description).toBe(updatedData.description);
    });
  });

  describe('DELETE /api/examples/:id', () => {
    test('should delete an example', async () => {
      const example = await Example.create({
        name: 'Delete Test',
        description: 'To be deleted'
      });

      const response = await request(app).delete(`/api/examples/${example._id}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');

      // Verify it's actually deleted
      const deletedExample = await Example.findById(example._id);
      expect(deletedExample).toBeNull();
    });
  });
});
