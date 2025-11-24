import { describe, test, expect, beforeAll, afterAll } from '@jest/globals';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.test' });

describe('Database Connection', () => {
  beforeAll(async () => {
    // Close any existing connections
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });

  afterAll(async () => {
    // Clean up after tests
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });

  test('should connect to MongoDB successfully', async () => {
    const connection = await mongoose.connect(process.env.MONGODB_URI);

    expect(connection.connection.readyState).toBe(1); // 1 = connected
    expect(connection.connection.host).toBeDefined();
    expect(connection.connection.name).toBe('mpdsi_test');
  });

  test('should have valid database connection', () => {
    expect(mongoose.connection.readyState).toBe(1);
    expect(mongoose.connection.db).toBeDefined();
  });

  test('connection should have correct URI', () => {
    expect(process.env.MONGODB_URI).toContain('mongodb://');
    expect(process.env.MONGODB_URI).toContain('mpdsi_test');
  });
});
