const mongoose = require('mongoose');
const User = require('./src/models/User');
const dotenv = require('dotenv');

dotenv.config();

const debugUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pvc-studio');
        console.log('Connected to MongoDB');

        const users = await User.find({});
        console.log('Found', users.length, 'users');
        users.forEach(u => {
            console.log('User:', u.email, 'Role:', u.role, 'ID:', u._id);
        });

        process.exit();
    } catch (error) {
        console.error('Debug Error:', error);
        process.exit(1);
    }
};

debugUsers();
