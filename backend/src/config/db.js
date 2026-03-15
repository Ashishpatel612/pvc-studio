const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Fallback to local MongoDB if URI is not provided in .env
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pvc-studio');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error.message}`);
        console.log('Backend server running without database connection. Some features will fail.');
    }
};

module.exports = connectDB;
