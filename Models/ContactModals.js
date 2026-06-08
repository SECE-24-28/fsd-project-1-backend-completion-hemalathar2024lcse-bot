const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    name: String,
    price: Number,
    image: String,
    quantity: {
        type: Number,
        default: 1,
        min: 1,
    },
});

const CartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    items: [CartItemSchema],
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Cart", CartSchema);