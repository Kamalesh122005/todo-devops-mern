const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const tasksRoute = require('./routes/tasks');
app.use('/api/tasks', tasksRoute);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'The request failed. Check the backend log and MongoDB connection.' });
});

async function startServer() {
    if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI is missing. Set it in backend/.env.');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    return app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

if (require.main === module) {
    startServer().catch((err) => {
        console.error(`Backend failed to start: ${err.message}`);
        process.exit(1);
    });
}

module.exports = { app, startServer };
