const mongoose = require('mongoose');

const AdoptionSchema = new mongoose.Schema({
    petName: {
        type: String,
        required: true,
    },
    petType: {
        type: String,
        required: true,
    },
    applicantName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    reason: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Adoption", AdoptionSchema);