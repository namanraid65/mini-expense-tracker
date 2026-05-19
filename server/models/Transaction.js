const mongoose = require('mongoose');

const transactionSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title']
    },
    description: {
      type: String
    },
    amount: {
      type: Number,
      required: [true, 'Please add an amount'],
      min: [0.01, 'Amount must be greater than 0']
    },
    type: {
      type: String,
      required: [true, 'Please specify the type'],
      enum: ['income', 'expense']
    },
    date: {
      type: Date,
      required: [true, 'Please add a date']
    },
    category: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Transaction', transactionSchema);
