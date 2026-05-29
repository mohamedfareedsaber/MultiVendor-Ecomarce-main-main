const { Schema, model } = require('mongoose')

const sellerWalletSchema = new Schema(
  {
    sellerId: {
      type: Schema.ObjectId,
      ref: 'sellers',
      required: true
    },

    orderId: {
      type: Schema.ObjectId,
      ref: 'authOrders',
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    type: {
      type: String,
      enum: ['credit', 'debit'],
      default: 'credit'
    },

    source: {
      type: String,
      enum: ['order', 'withdraw'],
      default: 'order'
    },

    month: {
      type: Number,
      required: true
    },

    year: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
)

module.exports = model('sellerWallets', sellerWalletSchema)