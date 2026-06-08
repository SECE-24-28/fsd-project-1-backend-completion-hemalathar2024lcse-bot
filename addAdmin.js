// addAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const UserSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    phone: String,
    email: String,
    password: String,
    role: String,
});

const User = mongoose.model("User", UserSchema);

const addAdmin = async () => {
    try {
        const mongoURI = process.env.MONGO_URL;
        
        if (!mongoURI) {
            console.error('❌ MONGO_URL not found in .env file!');
            process.exit(1);
        }
        
        console.log('Connecting to MongoDB Atlas (Petshop cluster)...');
        
        await mongoose.connect(mongoURI, {
            serverSelectionTimeoutMS: 30000,
        });
        
        console.log('✅ Connected successfully!');
        
        const adminEmail = 'suryasekar626@gmail.com';
        const adminPassword = 'Surya@123';
        
        // Check if admin exists
        const existingAdmin = await User.findOne({ email: adminEmail });
        if (existingAdmin) {
            console.log('Admin already exists, updating role...');
            existingAdmin.role = 'admin';
            await existingAdmin.save();
            console.log(' Admin role updated successfully!');
        } else {
            // Create new admin
            const hashedPassword = await bcrypt.hash(adminPassword, 10);
            const admin = new User({
                firstname: 'Surya',
                lastname: 'Sekar',
                phone: '9876543210',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin',
            });
            await admin.save();
            console.log(' Admin created successfully!');
        }
        
        const userCount = await User.countDocuments();
        console.log(`\n Total users in database: ${userCount}`);
        
        console.log('\n Admin Credentials:');
        console.log(`   Email: ${adminEmail}`);
        console.log(`   Password: ${adminPassword}`);
        console.log(`   Role: Admin\n`);
        
        await mongoose.disconnect();
        process.exit();
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

addAdmin();