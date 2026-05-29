const router = require('express').Router()
const { authMiddleware } = require('../../middlewares/authMiddleware')
const productController = require('../../controllers/dashboard/productController')

router.post('/product-add', authMiddleware, productController.add_product)
router.get('/products-get', authMiddleware, productController.products_get)
router.get('/product-get/:productId', authMiddleware, productController.product_get)
router.put('/product-update', productController.product_update)
router.post('/product-image-update', authMiddleware, productController.product_image_update)
router.get('/discount-products-get', authMiddleware, productController.discount_products_get)

module.exports = router