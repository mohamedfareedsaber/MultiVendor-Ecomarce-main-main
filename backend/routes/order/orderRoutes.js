const router = require('express').Router()
const controller = require('../../controllers/order/orderController')

// customer
router.post('/home/order/place-order', controller.place_order.bind(controller))
router.get('/home/customer/get-dashboard-data/:userId', controller.get_customer_dashboard_data.bind(controller))
router.get('/home/customer/get-orders/:customerId/:status', controller.get_orders.bind(controller))
router.get('/home/customer/get-order/:orderId', controller.get_order.bind(controller))

// admin
router.get('/admin/orders', controller.get_admin_orders.bind(controller))
router.get('/admin/order/:orderId', controller.get_admin_order.bind(controller))
router.put('/admin/order-status/update/:orderId', controller.admin_order_status_update.bind(controller))
router.put('/admin/order-payment/paid/:orderId', controller.admin_payment_paid.bind(controller))

// seller
router.get('/seller/order/:orderId', controller.get_seller_order.bind(controller))
router.get('/seller/orders/:sellerId', controller.get_seller_orders.bind(controller))
router.put('/seller/order-status/update/:orderId', controller.seller_order_status_update.bind(controller))

module.exports = router