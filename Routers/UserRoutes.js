const express = require("express");
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Temporary in-memory user storage (replace with database later)
let users = [];

// Admin user that was already created
const adminUser = {
    id: '1',
    firstname: 'Surya',
    lastname: 'Sekar',
    email: 'suryasekar626@gmail.com',
    password: '$2a$10$hashedpasswordhere', // This will be set properly
    role: 'admin'
};

// Signup
router.post("/signup", async (req, res) => {
    try {
        const { firstname, lastname, phone, email, password } = req.body;
        
        // Check if user exists
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user
        const newUser = {
            id: Date.now().toString(),
            firstname,
            lastname,
            phone,
            email,
            password: hashedPassword,
            role: email === 'suryasekar626@gmail.com' ? 'admin' : 'user'
        };
        
        users.push(newUser);
        
        // Generate token
        const token = jwt.sign(
            { id: newUser.id, email: newUser.email, role: newUser.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                id: newUser.id,
                firstname: newUser.firstname,
                lastname: newUser.lastname,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user
        let user = users.find(u => u.email === email);
        
        // Check for admin email
        if (email === 'suryasekar626@gmail.com' && !user) {
            // Create admin user on first login
            const hashedPassword = await bcrypt.hash('Surya@123', 10);
            user = {
                id: Date.now().toString(),
                firstname: 'Surya',
                lastname: 'Sekar',
                phone: '9876543210',
                email: email,
                password: hashedPassword,
                role: 'admin'
            };
            users.push(user);
        }
        
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
        // Verify password
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
        // Generate token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get current user
router.get("/me", (req, res) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = users.find(u => u.id === decoded.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({
            id: user.id,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email,
            role: user.role
        });
    } catch (error) {
        res.status(401).json({ message: "Invalid token" });
    }
});

module.exports = router;