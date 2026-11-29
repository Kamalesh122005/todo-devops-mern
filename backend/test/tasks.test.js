const request = require('supertest');
const { server, app } = require('../index');
const mongoose = require('mongoose');

describe('GET /api/tasks', () => {

    it('should return 200 OK', async () => {
        const res = await request(app).get('/api/tasks');

        expect(res.statusCode).toBe(200);
    });

    it('should return an array', async () => {
        const res = await request(app).get('/api/tasks');

        expect(Array.isArray(res.body)).toBe(true);
    });

    it('should return task objects with required fields', async () => {
        const res = await request(app).get('/api/tasks');

        if (res.body.length > 0) {
            expect(res.body[0]).toHaveProperty('_id');
            expect(res.body[0]).toHaveProperty('text');
            expect(res.body[0]).toHaveProperty('createdAt');
            expect(res.body[0]).toHaveProperty('updatedAt');
        }
    });

});

afterAll(async () => {
    await mongoose.connection.close();
    await server.close();
});