const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGO_URL;

mongoose.connect(MONGODB_URI)
    .then(() => console.log(' MongoDB Atlas connected successfully!'))
    .catch(err => console.log(' MongoDB connection error:', err.message));

// Simple routes for testing
app.get('/', (req, res) => {
    res.json({ message: 'Pawfect API is running!' });
});

app.get('/api/test', (req, res) => {
    res.json({ message: 'API is working!' });
});

// Try to load routes if they exist
try {
    app.use('/api/users', require('./Routers/UserRoutes'));
    app.use('/api/products', require('./Routers/ProductRoutes'));
    app.use('/api/cart', require('./Routers/CartRoutes'));
    app.use('/api/adoption', require('./Routers/AdoptionRoutes'));
    app.use('/api/contact', require('./Routers/ContactRoutes'));
    app.use('/api/admin', require('./Routers/AdminRoutes'));
    console.log(' Routes loaded successfully');
} catch (error) {
    console.log(' Routes not yet created:', error.message);
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
    console.log(` Test API: http://localhost:${PORT}/api/test`);
});