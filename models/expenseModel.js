const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const expenseSchema = new Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer'
  },
  description: {
    type: String,
    required: true
  },
  amountToGive: {
    type: Number,
  },
  amountToGet: {
    type: Number,
  },
  date: {
    type: Date,
    default: Date.now
  },
});

// Adding a virtual field for total_amount
expenseSchema.virtual('totalAmount').get(function() {
  return (this.amountToGive || 0) + (this.amountToGet || 0);
});

// Ensure virtual fields are included when converting the document to JSON
expenseSchema.set('toJSON', { virtuals: true });

const Expense = mongoose.model('Expense', expenseSchema);

module.exports = Expense;
