const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shop_db';
        await mongoose.connect(uri);
        console.log(`Connected to MongoDB successfully: ${uri}`);
    } catch (err) {
        console.error('Failed to connect to MongoDB:', err.message);
    }
};

module.exports = connectDB;
