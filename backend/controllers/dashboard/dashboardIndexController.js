const mongoose = require('mongoose')
const authorOrder = require('../../models/authOrder')
const customerOrder = require('../../models/customerOrder')
const sellerWallet = require('../../models/sellerWallet')
const myShopWallet = require('../../models/myShopWallet')
const sellerModel = require('../../models/sellerModel')
const adminSellerMessage = require('../../models/chat/adminSellerMessage')
const sellerCustomerMessage = require('../../models/chat/sellerCustomerMessage')
const productModel = require('../../models/productModel')
const { responseReturn } = require('../../utiles/response')

const { ObjectId } = mongoose.Types

const emptyChartData = () => ({
  orders: Array(12).fill(0),
  revenue: Array(12).fill(0),
  sales: Array(12).fill(0)
})

const getSellerMonthlyChartData = async sellerId => {
  const chartData = emptyChartData()

  const orders = await authorOrder.aggregate([
    {
      $match: {
        sellerId: new ObjectId(sellerId)
      }
    },
    {
      $group: {
        _id: {
          month: { $month: '$createdAt' }
        },
        orders: { $sum: 1 },
        revenue: { $sum: '$price' }
      }
    }
  ])

  orders.forEach(item => {
    const index = item._id.month - 1
    chartData.orders[index] = item.orders
    chartData.revenue[index] = Number(item.revenue || 0)
    chartData.sales[index] = Number(item.revenue || 0)
  })

  return chartData
}

const getAdminMonthlyChartData = async () => {
  const chartData = emptyChartData()

  const orders = await customerOrder.aggregate([
    {
      $group: {
        _id: {
          month: { $month: '$createdAt' }
        },
        orders: { $sum: 1 },
        revenue: { $sum: '$price' }
      }
    }
  ])

  const sellers = await sellerModel.aggregate([
    {
      $group: {
        _id: {
          month: { $month: '$createdAt' }
        },
        sellers: { $sum: 1 }
      }
    }
  ])

  orders.forEach(item => {
    const index = item._id.month - 1
    chartData.orders[index] = item.orders
    chartData.revenue[index] = Number(item.revenue || 0)
  })

  sellers.forEach(item => {
    const index = item._id.month - 1
    chartData.sales[index] = item.sellers
  })

  return chartData
}

module.exports.get_seller_dashboard_data = async (req, res) => {
  const { id } = req

  try {
    const sellerObjectId = new ObjectId(id)

    const totalSaleData = await sellerWallet.aggregate([
      {
        $match: {
          sellerId: sellerObjectId,
          type: 'credit'
        }
      },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$amount' }
        }
      }
    ])

    const totalProduct = await productModel.countDocuments({
      sellerId: sellerObjectId
    })

    const totalOrder = await authorOrder.countDocuments({
      sellerId: sellerObjectId
    })

    const totalPendingOrder = await authorOrder.countDocuments({
      sellerId: sellerObjectId,
      delivery_status: 'pending'
    })

    const recentMessage = await sellerCustomerMessage
      .find({
        $or: [
          { senderId: id },
          { receverId: id }
        ]
      })
      .sort({ createdAt: -1 })
      .limit(3)

    const recentOrders = await authorOrder
      .find({
        sellerId: sellerObjectId
      })
      .sort({ createdAt: -1 })
      .limit(5)

    const chartData = await getSellerMonthlyChartData(id)

    return responseReturn(res, 200, {
      totalOrder,
      totalSale: totalSaleData.length > 0 ? totalSaleData[0].totalAmount : 0,
      totalPendingOrder,
      recentMessage,
      messages: recentMessage,
      recentOrders,
      totalProduct,
      chartData
    })
  } catch (error) {
    console.log('get seller dashboard data error ' + error.message)
    return responseReturn(res, 500, {
      message: 'Internal server error'
    })
  }
}

module.exports.get_admin_dashboard_data = async (req, res) => {
  try {
    const totalSaleData = await myShopWallet.aggregate([
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$amount' }
        }
      }
    ])

    const totalProduct = await productModel.countDocuments({})

    const totalOrder = await customerOrder.countDocuments({})

    const totalSeller = await sellerModel.countDocuments({})

    const recentMessage = await adminSellerMessage
      .find({})
      .sort({ createdAt: -1 })
      .limit(3)

    const recentOrders = await customerOrder
      .find({})
      .sort({ createdAt: -1 })
      .limit(5)

    const chartData = await getAdminMonthlyChartData()

    return responseReturn(res, 200, {
      totalOrder,
      totalSale: totalSaleData.length > 0 ? totalSaleData[0].totalAmount : 0,
      totalSeller,
      recentMessage,
      messages: recentMessage,
      recentOrders,
      totalProduct,
      chartData
    })
  } catch (error) {
    console.log('get admin dashboard data error ' + error.message)
    return responseReturn(res, 500, {
      message: 'Internal server error'
    })
  }
}