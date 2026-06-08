// test-connection.js
const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
    console.log('Testing MongoDB connection...');
    console.log('MONGO_URL:', process.env.MONGO_URL);
    
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log(' Connection successful!');
        
        // List all databases
        const admin = mongoose.connection.db.admin();
        const dbs = await admin.listDatabases();
        console.log('\n Available databases:');
        dbs.databases.forEach(db => {
            console.log(`   - ${db.name}`);
        });
        
        await mongoose.disconnect();
    } catch (error) {
        console.error('Connection failed:', error.message);
    }
};

testConnection();