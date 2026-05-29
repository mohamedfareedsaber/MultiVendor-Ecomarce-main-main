const mongoose = require('mongoose')
const authOrderModel = require('../../models/authOrder')
const CustomerOrderModel = require('../../models/customerOrder')
const myShopWallet = require('../../models/myShopWallet')
const sellerWallet = require('../../models/sellerWallet')
const Product = require('../../models/productModel')
const Cart = require('../../models/cardModel')
const { responseReturn } = require('../../utiles/response')
const moment = require('moment')

class orderController {
  constructor() {
    this.statusCodes = {
      pending: '1',
      processing: '2',
      confirmed: '3',
      warehouse: '4',
      cancelled: '5',
      shipped: '6',
      delivered: '7'
    }

    this.allowedTransitions = {
      pending: ['processing', 'cancelled'],
      processing: ['warehouse', 'cancelled'],
      warehouse: ['shipped', 'cancelled'],
      shipped: ['delivered'],
      delivered: [],
      cancelled: []
    }

    this.platformCommissionPercent = 10
  }

  getCurrentStatus(statusHistory) {
    if (!statusHistory || statusHistory.length === 0) return 'pending'
    return statusHistory[statusHistory.length - 1].status
  }

  async generateInvoiceNumber(prefix, status) {
    const code = this.statusCodes[status] || '0'
    const random = Math.floor(1000 + Math.random() * 9000)
    return `${prefix}-${code}-${Date.now()}-${random}`
  }

  checkStatusTransition(currentStatus, newStatus) {
    const allowed = this.allowedTransitions[currentStatus] || []
    return allowed.includes(newStatus)
  }

  async calculateProductsFromDB(productsGroups) {
    let totalPrice = 0
    const finalGroups = []

    for (const group of productsGroups) {
      let sellerTotal = 0
      const finalProducts = []

      for (const item of group.products) {
        const productId = item.productId || item._id

        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
          throw new Error('Invalid product ID')
        }

        const product = await Product.findById(productId)

        if (!product) {
          throw new Error('Product not found')
        }

        const colorStock = product.stock?.find(s => s.colorName === item.color)
        if (!colorStock) {
          throw new Error(`Color ${item.color} not available for ${product.name}`)
        }

        const sizeStock = colorStock.sizes?.find(s => s.size === item.size)
        if (!sizeStock) {
          throw new Error(`Size ${item.size} not available for ${product.name}`)
        }

        if (sizeStock.quantity < item.quantity) {
          throw new Error(`Insufficient stock for ${product.name}`)
        }

        const price = Number(product.price || 0)
        const discount = Number(product.discount || 0)
        const finalPrice = price - (price * discount) / 100
        const lineTotal = finalPrice * Number(item.quantity)

        sellerTotal += lineTotal
        totalPrice += lineTotal

        finalProducts.push({
          productId: product._id,
          quantity: Number(item.quantity),
          color: item.color,
          size: item.size,
          price,
          discount,
          name: product.name,
          image: product.images?.[0] || ''
        })
      }

      finalGroups.push({
        sellerId: group.sellerId,
        price: sellerTotal,
        products: finalProducts
      })
    }

    return { totalPrice, finalGroups }
  }

  async reduceStock(productsGroups, session) {
    for (const group of productsGroups) {
      for (const item of group.products) {
        const product = await Product.findById(item.productId).session(session)

        const colorStock = product.stock.find(s => s.colorName === item.color)
        const sizeStock = colorStock.sizes.find(s => s.size === item.size)

        if (sizeStock.quantity < item.quantity) {
          throw new Error(`Insufficient stock for ${product.name}`)
        }

        sizeStock.quantity -= item.quantity
        await product.save({ session })
      }
    }
  }

  async place_order(req, res) {
    const { products, shipping_fee = 0, shippingInfo, userId } = req.body

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return responseReturn(res, 400, { message: 'Invalid user ID' })
    }

    const session = await mongoose.startSession()

    try {
      session.startTransaction()

      const initialStatus = 'pending'
      const tempDate = moment().format('LLL')
      const initialHistory = [{ status: initialStatus, date: new Date() }]

      const { totalPrice, finalGroups } = await this.calculateProductsFromDB(products)

      const allProducts = finalGroups.flatMap(group => group.products)

      const customerInvoice = await this.generateInvoiceNumber('CUST', initialStatus)

      const customerOrder = await CustomerOrderModel.create(
        [
          {
            customerId: new mongoose.Types.ObjectId(userId),
            products: allProducts,
            price: totalPrice,
            shipping_fee: Number(shipping_fee || 0),
            payment_status: 'cash',
            payment_method: 'cash',
            shippingInfo,
            invoiceNumber: customerInvoice,
            statusHistory: initialHistory,
            date: tempDate,
            delivery_status: initialStatus
          }
        ],
        { session }
      )

      const order = customerOrder[0]

      for (const group of finalGroups) {
        const authInvoice = await this.generateInvoiceNumber('AUTH', initialStatus)

        await authOrderModel.create(
          [
            {
              orderId: order._id,
              sellerId: new mongoose.Types.ObjectId(group.sellerId),
              products: group.products,
              price: group.price,
              payment_status: 'cash',
              payment_method: 'cash',
              shippingInfo,
              statusHistory: initialHistory,
              date: tempDate,
              invoiceNumber: authInvoice,
              delivery_status: initialStatus
            }
          ],
          { session }
        )
      }

      await this.reduceStock(finalGroups, session)

      const userCart = await Cart.findOne({
        userId: new mongoose.Types.ObjectId(userId)
      }).session(session)

      if (userCart) {
        const removeMap = new Map()

        allProducts.forEach(item => {
          const key = `${item.productId}-${item.color}-${item.size}`
          removeMap.set(key, true)
        })

        userCart.items = userCart.items.filter(item => {
          const key = `${item.productId}-${item.color}-${item.size}`
          return !removeMap.has(key)
        })

        await userCart.save({ session })
      }

      await session.commitTransaction()

      return responseReturn(res, 201, {
        message: 'Cash order placed successfully',
        orderId: order._id,
        invoiceNumber: customerInvoice
      })
    } catch (error) {
      await session.abortTransaction()

      return responseReturn(res, 500, {
        message: error.message || 'Order placement failed'
      })
    } finally {
      session.endSession()
    }
  }

  async admin_payment_paid(req, res) {
    const { orderId } = req.params

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return responseReturn(res, 400, { message: 'Invalid order ID' })
    }

    const session = await mongoose.startSession()

    try {
      session.startTransaction()

      const order = await CustomerOrderModel.findById(orderId).session(session)

      if (!order) {
        throw new Error('Order not found')
      }

      if (order.payment_status === 'paid') {
        throw new Error('Order already marked as paid')
      }

      await CustomerOrderModel.findByIdAndUpdate(
        orderId,
        {
          payment_status: 'paid',
          payment_method: 'cash'
        },
        { session, new: true }
      )

      await authOrderModel.updateMany(
        { orderId: new mongoose.Types.ObjectId(orderId) },
        {
          payment_status: 'paid',
          payment_method: 'cash'
        },
        { session }
      )

      await this.creditWallets(orderId, session)

      await session.commitTransaction()

      return responseReturn(res, 200, {
        message: 'Cash payment confirmed and wallets credited'
      })
    } catch (error) {
      await session.abortTransaction()

      return responseReturn(res, 500, {
        message: error.message || 'Failed to confirm cash payment'
      })
    } finally {
      session.endSession()
    }
  }

  async creditWallets(orderId, session) {
    const customerOrder = await CustomerOrderModel.findById(orderId).session(session)

    if (!customerOrder) {
      throw new Error('Customer order not found')
    }

    const alreadyCredited = await myShopWallet.findOne({
      orderId: customerOrder._id
    }).session(session)

    if (alreadyCredited) {
      throw new Error('Wallets already credited for this order')
    }

    const now = moment()
    const month = Number(now.format('M'))
    const year = Number(now.format('YYYY'))

    const suborders = await authOrderModel.find({
      orderId: customerOrder._id
    }).session(session)

    let totalCommission = 0

    for (const sub of suborders) {
      const commission = (Number(sub.price || 0) * this.platformCommissionPercent) / 100
      const sellerAmount = Number(sub.price || 0) - commission

      totalCommission += commission

      await sellerWallet.create(
        [
          {
            sellerId: sub.sellerId,
            orderId: sub._id,
            amount: sellerAmount,
            type: 'credit',
            source: 'order',
            month,
            year
          }
        ],
        { session }
      )
    }

    await myShopWallet.create(
      [
        {
          orderId: customerOrder._id,
          amount: totalCommission,
          type: 'commission',
          month,
          year
        }
      ],
      { session }
    )
  }

  async seller_order_status_update(req, res) {
    const { orderId } = req.params
    const { status } = req.body
    const sellerId = req.id

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return responseReturn(res, 400, { message: 'Invalid order ID' })
    }

    try {
      const query = sellerId
        ? { _id: orderId, sellerId: new mongoose.Types.ObjectId(sellerId) }
        : { _id: orderId }

      const order = await authOrderModel.findOne(query)

      if (!order) {
        return responseReturn(res, 404, { message: 'Order not found or not yours' })
      }

      const currentStatus = this.getCurrentStatus(order.statusHistory)

      if (!this.checkStatusTransition(currentStatus, status)) {
        return responseReturn(res, 400, {
          message: `Invalid status transition from ${currentStatus} to ${status}`
        })
      }

      const statusUpdate = { status, date: new Date() }

      const parts = order.invoiceNumber.split('-')
      parts[1] = this.statusCodes[status] || parts[1]
      const newInvoiceNumber = parts.join('-')

      const updated = await authOrderModel.findByIdAndUpdate(
        orderId,
        {
          $push: { statusHistory: statusUpdate },
          invoiceNumber: newInvoiceNumber,
          delivery_status: status
        },
        { new: true }
      )

      return responseReturn(res, 200, {
        message: 'Seller order status updated',
        authOrder: updated
      })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  async admin_order_status_update(req, res) {
    const { orderId } = req.params
    const { status } = req.body

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return responseReturn(res, 400, { message: 'Invalid order ID' })
    }

    const session = await mongoose.startSession()

    try {
      session.startTransaction()

      const order = await CustomerOrderModel.findById(orderId).session(session)

      if (!order) {
        throw new Error('Main order not found')
      }

      const currentStatus = this.getCurrentStatus(order.statusHistory)

      if (!this.checkStatusTransition(currentStatus, status)) {
        throw new Error(`Invalid status transition from ${currentStatus} to ${status}`)
      }

      const statusUpdate = { status, date: new Date() }

      const parts = order.invoiceNumber.split('-')
      parts[1] = this.statusCodes[status] || parts[1]
      const newInvoiceNumber = parts.join('-')

      const updatedCustomerOrder = await CustomerOrderModel.findByIdAndUpdate(
        orderId,
        {
          $push: { statusHistory: statusUpdate },
          invoiceNumber: newInvoiceNumber,
          delivery_status: status
        },
        { new: true, session }
      )

      if (status === 'cancelled' || status === 'delivered') {
        await authOrderModel.updateMany(
          { orderId: new mongoose.Types.ObjectId(orderId) },
          {
            $push: { statusHistory: statusUpdate },
            delivery_status: status
          },
          { session }
        )
      }

      await session.commitTransaction()

      return responseReturn(res, 200, {
        message: 'Main order status updated successfully',
        order: updatedCustomerOrder
      })
    } catch (error) {
      await session.abortTransaction()

      return responseReturn(res, 500, {
        message: error.message || 'Failed to update order status'
      })
    } finally {
      session.endSession()
    }
  }

  async get_customer_dashboard_data(req, res) {
    const { userId } = req.params

    try {
      const allOrders = await CustomerOrderModel.find({
        customerId: new mongoose.Types.ObjectId(userId)
      }).sort({ createdAt: -1 })

      const recentOrders = allOrders.slice(0, 5)

      let pendingOrder = 0
      let cancelledOrder = 0

      allOrders.forEach(order => {
        const status = this.getCurrentStatus(order.statusHistory)
        if (status === 'pending') pendingOrder++
        if (status === 'cancelled') cancelledOrder++
      })

      return responseReturn(res, 200, {
        recentOrders,
        pendingOrder,
        cancelledOrder,
        totalOrder: allOrders.length
      })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  async get_orders(req, res) {
    const { customerId, status } = req.params

    try {
      const query = {
        customerId: new mongoose.Types.ObjectId(customerId)
      }

      if (status !== 'all') {
        query.delivery_status = status
      }

      const orders = await CustomerOrderModel.find(query).sort({ createdAt: -1 })

      return responseReturn(res, 200, { orders })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  async get_order(req, res) {
    const { orderId } = req.params

    try {
      const order = await CustomerOrderModel.findById(orderId)
        .populate('products.productId', 'name price discount images brand slug')

      if (!order) {
        return responseReturn(res, 404, { message: 'Order not found' })
      }

      return responseReturn(res, 200, { order })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  async get_admin_orders(req, res) {
    let { page, parPage, searchValue } = req.query

    page = parseInt(page) || 1
    parPage = parseInt(parPage) || 10

    const skipPage = parPage * (page - 1)

    try {
      let matchStage = {}

      if (searchValue && searchValue.trim() !== '') {
        matchStage = {
          $or: [
            { invoiceNumber: { $regex: searchValue, $options: 'i' } },
            { 'shippingInfo.name': { $regex: searchValue, $options: 'i' } },
            { 'shippingInfo.phone': { $regex: searchValue, $options: 'i' } },
            { 'products.name': { $regex: searchValue, $options: 'i' } }
          ]
        }
      }

      const orders = await CustomerOrderModel.aggregate([
        { $match: matchStage },
        {
          $lookup: {
            from: 'authorders',
            localField: '_id',
            foreignField: 'orderId',
            as: 'suborders'
          }
        },
        { $sort: { createdAt: -1 } },
        { $skip: skipPage },
        { $limit: parPage }
      ])

      const totalOrder = await CustomerOrderModel.countDocuments(matchStage)

      return responseReturn(res, 200, { orders, totalOrder })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  async get_admin_order(req, res) {
    const { orderId } = req.params

    try {
      const order = await CustomerOrderModel.findById(orderId)
        .populate('products.productId', 'name price discount images brand slug')
        .lean()

      if (!order) {
        return responseReturn(res, 404, { message: 'Order not found' })
      }

      const suborders = await authOrderModel.find({ orderId: order._id })
        .populate('products.productId', 'name price discount images brand slug')
        .populate('sellerId', 'shopName')
        .lean()

      order.suborders = suborders

      return responseReturn(res, 200, { order })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  async get_seller_orders(req, res) {
    const { sellerId } = req.params
    let { page, parPage, searchValue } = req.query

    page = parseInt(page) || 1
    parPage = parseInt(parPage) || 10

    const skipPage = parPage * (page - 1)

    try {
      const matchStage = {
        sellerId: new mongoose.Types.ObjectId(sellerId)
      }

      if (searchValue && searchValue.trim() !== '') {
        matchStage.$or = [
          { invoiceNumber: { $regex: searchValue, $options: 'i' } },
          { 'products.name': { $regex: searchValue, $options: 'i' } },
          { 'shippingInfo.name': { $regex: searchValue, $options: 'i' } }
        ]
      }

      const orders = await authOrderModel.find(matchStage)
        .sort({ createdAt: -1 })
        .skip(skipPage)
        .limit(parPage)
        .populate('products.productId', 'name price discount images brand slug')
        .populate('orderId', 'invoiceNumber shippingInfo customerId payment_status')
        .exec()

      const totalOrder = await authOrderModel.countDocuments(matchStage)

      return responseReturn(res, 200, { orders, totalOrder })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }

  async get_seller_order(req, res) {
    const { orderId } = req.params

    try {
      const order = await authOrderModel.findById(orderId)
        .populate('products.productId', 'name price discount images brand slug')
        .populate('orderId', 'invoiceNumber shippingInfo customerId payment_status')
        .exec()

      if (!order) {
        return responseReturn(res, 404, { message: 'Order not found' })
      }

      return responseReturn(res, 200, { order })
    } catch (error) {
      return responseReturn(res, 500, { message: 'Internal server error' })
    }
  }
}

module.exports = new orderController()