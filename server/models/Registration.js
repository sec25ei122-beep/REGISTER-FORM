const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    eventName: {
      type: String,
      required: [true, 'Event name is required'],
      trim: true,
      minlength: [3, 'Event name must be at least 3 characters'],
    },
    registrationType: {
      type: String,
      enum: ['Standard', 'Premium', 'VIP'],
      default: 'Standard',
      required: true,
    },
    numberOfAttendees: {
      type: Number,
      required: [true, 'Number of attendees is required'],
      min: [1, 'At least 1 attendee is required'],
      max: [1000, 'Maximum 1000 attendees allowed'],
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total amount is required'],
      min: [0, 'Amount cannot be negative'],
    },
    amountPaid: {
      type: Number,
      default: 0,
      min: 0,
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Completed', 'Failed', 'Refunded', 'Partial'],
      default: 'Pending',
    },
    registrationStatus: {
      type: String,
      enum: ['Active', 'Completed', 'Cancelled', 'On Hold'],
      default: 'Active',
    },
    paymentMethod: {
      type: String,
      enum: ['Credit Card', 'Debit Card', 'UPI', 'Net Banking', 'Check'],
    },
    transactionId: String,
    comments: {
      type: String,
      trim: true,
    },
    registeredDate: {
      type: Date,
      default: Date.now,
    },
    eventDate: Date,
    eventLocation: String,
  },
  { timestamps: true }
);

// Index for faster queries
registrationSchema.index({ userId: 1, registrationStatus: 1 });
registrationSchema.index({ eventName: 1, registeredDate: -1 });

module.exports = mongoose.model('Registration', registrationSchema);
