const express = require("express");
const router = express.Router();

// Import your products data from the frontend
const PRODUCTS = [
    { id: 'p1', name: 'Premium Grain-Free Kibble', category: 'food', price: 42, oldPrice: 54, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=700&q=80', description: 'Salmon & sweet potato. 12lb bag.' },
    { id: 'p2', name: 'Cozy Memory Foam Bed', category: 'comfort', price: 68, image: 'https://i.pinimg.com/1200x/b3/a1/4f/b3a14f36a7e42773a7ad319736796714.jpg', description: 'Orthopedic support, washable cover.' }
];

router.get("/", (req, res) => {
    const { category } = req.query;
    if (category && category !== 'all') {
        const filtered = PRODUCTS.filter(p => p.category === category);
        res.json(filtered);
    } else {
        res.json(PRODUCTS);
    }
});

router.get("/:id", (req, res) => {
    const product = PRODUCTS.find(p => p.id === req.params.id);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

module.exports = router;