const router = require('express').Router()
const paymentController = require('../controllers/payment/paymentController')
const { authMiddleware } = require('../middlewares/authMiddleware')

// seller wallet details
router.get(
  '/payment/seller-payment-details/:sellerId',
  authMiddleware,
  paymentController.get_seller_payemt_details
)

// admin: get pending withdrawal requests
router.get(
  '/payment/request',
  authMiddleware,
  paymentController.get_payment_request
)

// seller: create withdrawal request
router.post(
  '/payment/withdrowal-request',
  authMiddleware,
  paymentController.withdrowal_request
)

// admin: confirm withdrawal manually
router.post(
  '/payment/request-confirm',
  authMiddleware,
  paymentController.payment_request_confirm
)

// admin: reject withdrawal request
router.post(
  '/payment/request-reject',
  authMiddleware,
  paymentController.payment_request_reject
)

module.exports = router