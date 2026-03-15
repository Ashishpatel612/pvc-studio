const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true // The user making the enquiry
    },
    designId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Design',
        required: false // Optional, if they are inquiring about a specific design
    },
    message: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Contacted', 'Closed'],
        default: 'Pending'
    }
}, {
    timestamps: true
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);
module.exports = Enquiry;
