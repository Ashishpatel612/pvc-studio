const mongoose = require('mongoose');
const Design = require('./src/models/Design');
const User = require('./src/models/User');
const dotenv = require('dotenv');

dotenv.config();

const debugDesigns = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pvc-studio');
        console.log('Connected to MongoDB');

        const designs = await Design.find({});
        console.log('Found', designs.length, 'designs');
        if (designs.length > 0) {
            console.log('First design:', JSON.stringify(designs[0], null, 2));
        }

        process.exit();
    } catch (error) {
        console.error('Debug Error:', error);
        process.exit(1);
    }
};

debugDesigns();
