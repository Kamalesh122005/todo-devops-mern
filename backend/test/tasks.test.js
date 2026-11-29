const request = require('supertest');
const mongoose = require('mongoose');
const { app } = require('../index');
const Task = require('../models/Task');

describe('Tasks API', () => {

    beforeAll(async () => {
        const mongoURI =
            process.env.MONGO_URI_TEST ||
            'mongodb://localhost:27017/todo_test';

        await mongoose.connect(mongoURI);

        // Clear test database
        await Task.deleteMany({});

        // Seed test data
        await Task.insertMany([
            { text: 'Test Task 1' },
            { text: 'Test Task 2' },
            { text: 'Test Task 3' }
        ]);
    });

    it('should return 200 OK', async () => {
        const res = await request(app).get('/api/tasks');

        expect(res.statusCode).toBe(200);
    });

    it('should return an array', async () => {
        const res = await request(app).get('/api/tasks');

        expect(Array.isArray(res.body)).toBe(true);
    });

    it('should return seeded tasks', async () => {
        const res = await request(app).get('/api/tasks');

        const taskTexts = res.body.map(task => task.text);

        expect(taskTexts).toContain('Test Task 1');
        expect(taskTexts).toContain('Test Task 2');
        expect(taskTexts).toContain('Test Task 3');
    });

    it('should return task objects with required properties', async () => {
        const res = await request(app).get('/api/tasks');

        expect(res.body.length).toBeGreaterThan(0);

        const task = res.body[0];

        expect(task).toHaveProperty('_id');
        expect(task).toHaveProperty('text');
        expect(task).toHaveProperty('createdAt');
        expect(task).toHaveProperty('updatedAt');
    });

});

afterAll(async () => {
    await Task.deleteMany({});
    await mongoose.connection.close();
});