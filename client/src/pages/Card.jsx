import React, { useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Headers from '../components/Headers'
import Footer from '../components/Footer'
import toast from 'react-hot-toast'
import { useSelector, useDispatch } from 'react-redux'
import {
  get_card_products,
  delete_card_product,
  messageClear,
  quantity_inc,
  quantity_dec
} from '../store/reducers/cardReducer'
import { useTranslation } from 'react-i18next'
import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi'

const Card = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { userInfo } = useSelector(state => state.auth)

  const {
    card_products = [],
    successMessage,
    price = 0,
    buy_product_item = 0,
    shipping_fee = 0,
    errorMessage
  } = useSelector(state => state.card)

  const totalCartItems = useMemo(() => {
    return card_products.reduce(
      (acc, group) => acc + (group.products?.length || 0),
      0
    )
  }, [card_products])

  useEffect(() => {
    if (userInfo?.id) {
      dispatch(get_card_products(userInfo.id))
    }
  }, [dispatch, userInfo?.id])

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())

      if (userInfo?.id) {
        dispatch(get_card_products(userInfo.id))
      }
    }

    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }
  }, [successMessage, errorMessage, dispatch, userInfo?.id])

  const handleIncrement = (cartId, currentQty, maxStock) => {
    if (currentQty < maxStock) {
      dispatch(quantity_inc(cartId))
    } else {
      toast.error(t('Maximum quantity reached'))
    }
  }

  const handleDecrement = (cartId, currentQty) => {
    if (currentQty > 1) {
      dispatch(quantity_dec(cartId))
    }
  }

  const handleProceedToCheckout = () => {
    if (card_products.length > 0) {
      navigate('/shipping', {
        state: {
          products: card_products,
          price,
          shipping_fee,
          items: buy_product_item
        }
      })
    } else {
      toast.error(t('Your cart is empty. Please add items before proceeding to checkout.'))
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Headers />

      <main className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-12">
        {card_products.length > 0 ? (
          <>
            <div className="mb-8">
              <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
                Shopping Cart
              </p>
              <h1 className="text-5xl md:text-4xl sm:text-3xl font-black text-[#111827] mt-3">
                {t('Your Cart')} ({totalCartItems} {t('items')})
              </h1>
            </div>

            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-8 md:col-span-12">
                <div className="flex flex-col gap-6">
                  {card_products.map(sellerGroup => (
                    <div
                      key={sellerGroup.sellerId}
                      className="bg-white rounded-[30px] border border-slate-100 shadow-sm p-6"
                    >
                      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
                        <h3 className="text-xl font-black text-[#111827]">
                          {sellerGroup.shopName}
                        </h3>
                        <span className="text-sm font-bold text-slate-400">
                          {sellerGroup.products?.length || 0} items
                        </span>
                      </div>

                      <div className="flex flex-col gap-4">
                        {sellerGroup.products?.map(item => {
                          const product = item.productInfo
                          const priceValue = Number(product.price || 0)
                          const discount = Number(product.discount || 0)
                          const finalPrice =
                            priceValue - priceValue * discount / 100

                          return (
                            <div
                              key={item._id}
                              className="flex items-center justify-between gap-5 rounded-[24px] bg-[#F8FAFC] border border-slate-100 p-4 md:flex-col md:items-start"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-[100px] h-[100px] rounded-2xl bg-white overflow-hidden flex-shrink-0">
                                  <img
                                    className="w-full h-full object-contain p-2"
                                    src={product.images?.[0]}
                                    alt={product.name}
                                  />
                                </div>

                                <div>
                                  <h4 className="font-black text-[#111827] line-clamp-2">
                                    {product.name}
                                  </h4>
                                  <p className="text-sm text-slate-500 mt-2">
                                    {t('Brand')}: {product.brand || 'N/A'}
                                  </p>
                                  <p className="text-sm text-slate-500">
                                    {t('Variant')}: {item.color || 'N/A'}, {item.size || 'N/A'}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-5 md:w-full md:justify-between">
                                <div className="flex items-center bg-white rounded-full border border-slate-100 overflow-hidden">
                                  <button
                                    onClick={() => handleDecrement(item._id, item.quantity)}
                                    className="w-10 h-10 flex items-center justify-center font-black hover:bg-slate-100"
                                  >
                                    -
                                  </button>
                                  <span className="w-12 h-10 flex items-center justify-center font-black">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => handleIncrement(item._id, item.quantity, product.totalStock)}
                                    className="w-10 h-10 flex items-center justify-center font-black hover:bg-slate-100"
                                  >
                                    +
                                  </button>
                                </div>

                                <div className="text-right">
                                  <p className="text-xl font-black text-[#FF6B35]">
                                    ${finalPrice.toFixed(2)}
                                  </p>
                                  {discount > 0 && (
                                    <p className="text-sm line-through text-slate-400">
                                      ${priceValue.toFixed(2)}
                                    </p>
                                  )}
                                </div>

                                <button
                                  onClick={() => dispatch(delete_card_product(item._id))}
                                  className="w-11 h-11 rounded-full bg-white text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition"
                                >
                                  <FiTrash2 />
                                </button>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="col-span-4 md:col-span-12">
                <div className="bg-white rounded-[30px] border border-slate-100 shadow-sm p-7 sticky top-32">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-2xl mb-5">
                    <FiShoppingBag />
                  </div>

                  <h2 className="text-3xl font-black text-[#111827]">
                    {t('Order Summary')}
                  </h2>

                  <div className="mt-6 flex flex-col gap-4">
                    <div className="flex justify-between text-slate-600">
                      <span>{buy_product_item} {t('Items')}</span>
                      <span className="font-black text-[#111827]">
                        ${Number(price).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between text-slate-600">
                      <span>{t('Shipping Fee')}</span>
                      <span className="font-black text-[#111827]">
                        ${Number(shipping_fee).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between pt-5 border-t border-slate-100 text-xl">
                      <span className="font-black text-[#111827]">{t('Total')}</span>
                      <span className="font-black text-[#FF6B35]">
                        ${Number(price + shipping_fee).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-2">
                    <input
                      className="flex-1 h-[48px] px-4 border border-slate-200 rounded-2xl bg-[#F8FAFC] outline-none focus:border-[#FF6B35]"
                      type="text"
                      placeholder={t('Enter coupon code')}
                    />
                    <button className="px-5 rounded-2xl bg-[#111827] text-white font-black">
                      {t('Apply')}
                    </button>
                  </div>

                  <button
                    onClick={handleProceedToCheckout}
                    className="mt-6 w-full h-[54px] rounded-full bg-[#FF6B35] text-white font-black hover:bg-[#111827] transition flex items-center justify-center gap-2"
                  >
                    {t('Proceed to Checkout')} <FiArrowRight />
                  </button>
                </div>
              </aside>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-[36px] border border-slate-100 p-14 text-center">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-4xl">
              <FiShoppingBag />
            </div>

            <h2 className="text-4xl font-black text-[#111827] mt-6">
              {t('Your cart is empty')}
            </h2>

            <p className="text-slate-500 mt-2">
              Add products to your cart and come back here to checkout.
            </p>

            <Link
              to="/shops"
              className="inline-flex mt-7 px-8 py-4 rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition"
            >
              {t('Continue Shopping')}
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Card