const User = require("../Models/UserModels");
const jwt = require('jsonwebtoken');

// List of admin emails (you can add multiple)
const ADMIN_EMAILS = [
    'suryasekar626@gmail.com',  // Your admin email
    'admin@pawfect.com'          // Default admin
];

// Generate JWT Token
const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
};

// Signup User
const signupUser = async (req, res) => {
    try {
        const { firstname, lastname, phone, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "User already exists with this email",
            });
        }

        // Check if this email should be admin
        const role = ADMIN_EMAILS.includes(email) ? 'admin' : 'user';

        const NewUser = new User({
            firstname,
            lastname,
            phone,
            email,
            password,
            role,  // Set role based on email
        });

        const savedUser = await NewUser.save();
        const token = generateToken(savedUser);

        res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                id: savedUser._id,
                firstname: savedUser.firstname,
                lastname: savedUser.lastname,
                email: savedUser.email,
                role: savedUser.role,
            },
        });
    } catch (error) {
        res.status(500).json({
            message: "User registration failed",
            error: error.message,
        });
    }
};

// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        let user = await User.findOne({ email });
        
        // If user doesn't exist and it's the special admin email, create admin account
        if (!user && email === 'suryasekar626@gmail.com') {
            // Auto-create admin account for this email
            const newAdmin = new User({
                firstname: "Surya",
                lastname: "Sekar",
                phone: "9876543210",
                email: email,
                password: password,
                role: "admin",
            });
            user = await newAdmin.save();
        } 
        // If user doesn't exist and not special email
        else if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        // If user exists but role needs to be updated to admin
        if (email === 'suryasekar626@gmail.com' && user.role !== 'admin') {
            user.role = 'admin';
            await user.save();
        }

        const token = generateToken(user);

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message,
        });
    }
};

// Get Current User
const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

// Update user role (Admin only - to add more admins)
const updateUserRole = async (req, res) => {
    try {
        const { email, role } = req.body;
        const user = await User.findOneAndUpdate(
            { email },
            { role },
            { new: true }
        );
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ message: "User role updated", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create Admin (Manual - run once)
const createAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Check if admin already exists
        const adminExists = await User.findOne({ email });
        if (adminExists) {
            return res.status(400).json({ message: "Admin already exists" });
        }

        const admin = new User({
            firstname: "Admin",
            lastname: "User",
            phone: "9999999999",
            email: email,
            password: password,
            role: "admin",
        });

        await admin.save();
        res.json({ message: "Admin created successfully", admin: { email: admin.email, role: admin.role } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    signupUser,
    loginUser,
    getCurrentUser,
    createAdmin,
    updateUserRole,
};