const mongoose = require('mongoose');
const plm = require('passport-local-mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    password: {
        type: String
    },
    customers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customers'
    }],
    isAdmin: {
        type: Boolean,
        default: false
    },
    dp: {
        type: String
    },
    date: {
        type: Date,
        default: Date.now
    },
    // resetPasswordToken: String,
    // resetPasswordExpires: Date,
});

userSchema.plugin(plm);
const User = mongoose.model('User', userSchema);

module.exports = User