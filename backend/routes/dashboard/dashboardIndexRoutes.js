const router = require('express').Router()

const { authMiddleware } = require('../../middlewares/authMiddleware')

const {
  get_seller_dashboard_data,
  get_admin_dashboard_data
} = require('../../controllers/dashboard/dashboardIndexController')

// seller dashboard
router.get(
  '/seller/get-dashboard-index-data',
  authMiddleware,
  get_seller_dashboard_data
)

// admin dashboard
router.get(
  '/admin/get-dashboard-index-data',
  authMiddleware,
  get_admin_dashboard_data
)

module.exports = router