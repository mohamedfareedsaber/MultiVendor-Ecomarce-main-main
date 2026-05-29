const router = require('express').Router()
const cardController = require('../../controllers/home/cardController')

router.post('/home/product/add-to-card', cardController.add_to_cart)
router.get('/home/product/get-card-product/:userId', cardController.get_card_products)
router.delete('/home/product/delete-card-product/:cart_id', cardController.delete_cart_product)
router.put('/home/product/quantity-inc/:card_id', cardController.quantity_inc)
router.put('/home/product/quantity-dec/:card_id', cardController.quantity_dec)

router.post('/home/product/add-to-wishlist', cardController.add_to_wishlist)
router.get('/home/product/get-wishlist-products/:userId', cardController.get_wishlist_products)
router.delete('/home/product/delete-wishlist-product/:wishlistId', cardController.remove_wishlist)

module.exports = router