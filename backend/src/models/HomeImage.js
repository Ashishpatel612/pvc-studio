const mongoose = require('mongoose');

const homeImageSchema = new mongoose.Schema({
    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    imageUrl: {
        type: String,
        required: true
    },
    approved: {
        type: Boolean,
        default: false // Admin must approve before showing in gallery
    }
}, {
    timestamps: true
});

const HomeImage = mongoose.model('HomeImage', homeImageSchema);
module.exports = HomeImage;
