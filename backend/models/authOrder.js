const { Schema, model } = require('mongoose')

const authOrderSchema = new Schema(
  {
    orderId: {
      type: Schema.ObjectId,
      ref: 'customerOrders',
      required: true
    },

    sellerId: {
      type: Schema.ObjectId,
      ref: 'sellers',
      required: true
    },

    products: [
      {
        productId: {
          type: Schema.ObjectId,
          ref: 'Product',
          required: true
        },
        quantity: {
          type: Number,
          required: true
        },
        color: String,
        size: String,
        price: Number,
        discount: Number,
        name: String,
        image: String
      }
    ],

    price: {
      type: Number,
      required: true
    },

    payment_status: {
      type: String,
      required: true,
      default: 'unpaid'
    },

    payment_method: {
      type: String,
      default: ''
    },

    shippingInfo: {
      name: { type: String, required: true },
      address: { type: String, required: true },
      phone: { type: String, required: true },
      post: { type: String, required: true },
      province: { type: String, required: true },
      city: { type: String, required: true },
      area: { type: String, required: true }
    },

    statusHistory: [
      {
        status: String,
        date: { type: Date, default: Date.now }
      }
    ],

    invoiceNumber: {
      type: String,
      unique: true,
      required: true
    },

    date: {
      type: String,
      required: true
    },

    delivery_status: {
      type: String,
      default: 'pending'
    }
  },
  { timestamps: true }
)

module.exports = model('authOrders', authOrderSchema)