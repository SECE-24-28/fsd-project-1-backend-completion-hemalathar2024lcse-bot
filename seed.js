const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./Models/ProductModels');

dotenv.config();

const products = [
    // Add your 32 products here
    { name: 'Premium Grain-Free Kibble', category: 'food', price: 42, oldPrice: 54, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=700&q=80', description: 'Salmon & sweet potato. 12lb bag.', inStock: true },
    { name: 'Cozy Memory Foam Bed', category: 'comfort', price: 68, image: 'https://i.pinimg.com/1200x/b3/a1/4f/b3a14f36a7e42773a7ad319736796714.jpg', description: 'Orthopedic support, washable cover.', inStock: true },
    // ... add all 32 products
];

mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log('Products seeded successfully!');
        process.exit();
    })
    .catch(err => {
        console.log('Error:', err);
        process.exit(1);
    });