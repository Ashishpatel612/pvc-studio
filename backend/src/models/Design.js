const mongoose = require('mongoose');

const designSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['PVC Panels', 'Wall Design', 'Ceiling Design', 'Bedroom', 'Living Room']
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: String, // e.g. "$15 - $35 per sq ft" or numeric
        required: true
    },
    imageUrl: {
        type: String,
        required: true // Cloudinary URL
    },
    videoUrl: {
        type: String,
        default: '' // Optional Cloudinary Video URL
    },
    brochureUrl: {
        type: String,
        default: '' // Optional PDF/Brochure URL
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false // Optional for initial seeding
    }
}, {
    timestamps: true
});

const Design = mongoose.model('Design', designSchema);
module.exports = Design;
