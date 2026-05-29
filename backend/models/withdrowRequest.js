const { Schema, model } = require('mongoose')

const withdrawRequestSchema = new Schema(
  {
    sellerId: {
      type: Schema.ObjectId,
      ref: 'sellers',
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 1
    },

    status: {
      type: String,
      enum: ['pending', 'success', 'rejected'],
      default: 'pending'
    },

    note: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
)

module.exports = model('withdrawRequest', withdrawRequestSchema)