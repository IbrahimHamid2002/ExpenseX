const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const customerSchema = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    customer_name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    expenses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expense'
    }],
    date: {
        type: Date,
        default: Date.now
    },
});

const Customer = mongoose.model('Customer', customerSchema);
module.exports = Customer;