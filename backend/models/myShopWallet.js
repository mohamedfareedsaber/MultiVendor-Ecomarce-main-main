const { Schema, model } = require('mongoose')

const myShopWalletSchema = new Schema(
  {
    orderId: {
      type: Schema.ObjectId,
      ref: 'customerOrders',
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    type: {
      type: String,
      enum: ['commission', 'shipping_fee', 'manual'],
      default: 'commission'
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

module.exports = model('myShopWallets', myShopWalletSchema)