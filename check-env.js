// check-env.js
require('dotenv').config();

console.log('Checking .env file:');
console.log('PORT:', process.env.PORT);
console.log('MONGO_URL:', process.env.MONGO_URL);
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Set ' : 'Not set ');
console.log('ADMIN_EMAIL:', process.env.ADMIN_EMAIL);
console.log('ADMIN_PASSWORD:', process.env.ADMIN_PASSWORD ? 'Set ' : 'Not set ');

if (process.env.MONGO_URL) {
    console.log('\nMONGO_URL is set correctly');
    if (process.env.MONGO_URL.includes('petshop')) {
        console.log(' Using correct cluster: petshop');
    } else {
        console.log('Wrong cluster! Should be petshop, not cluster0');
    }
} else {
    console.log(' MONGO_URL is not set!');
}