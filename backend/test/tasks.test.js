const request = require('supertest');
const mongoose = require('mongoose');
const { app } = require('../index');

let server;

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
    server = app.listen(0);
});

describe('GET api/tasks', () => {
    it('should return 200 OK', async () => {
        const res = await request(app).get('/api/tasks');

        expect(res.statusCode).toBe(200);
    });
});

afterAll(async () => {
    await server.close();
    await mongoose.connection.close();
});