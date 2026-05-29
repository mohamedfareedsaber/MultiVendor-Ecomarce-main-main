import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { get_order } from '../../store/reducers/orderReducer'
import { FiMapPin, FiMail, FiPackage, FiCreditCard } from 'react-icons/fi'

const StatusBadge = ({ value }) => {
  const status = value || 'N/A'

  const classes =
    status === 'paid' || status === 'delivered'
      ? 'bg-green-50 text-green-700 border-green-100'
      : status === 'cash'
        ? 'bg-blue-50 text-blue-700 border-blue-100'
        : status === 'cancelled' || status === 'unpaid'
          ? 'bg-red-50 text-red-700 border-red-100'
          : 'bg-orange-50 text-orange-700 border-orange-100'

  return (
    <span className={`px-4 py-2 rounded-full border text-sm font-black capitalize ${classes}`}>
      {status}
    </span>
  )
}

const Order = () => {
  const { orderId } = useParams()
  const dispatch = useDispatch()

  const { myOrder, isLoading } = useSelector(state => state.order)
  const { userInfo } = useSelector(state => state.auth)

  useEffect(() => {
    if (orderId) {
      dispatch(get_order(orderId))
    }
  }, [orderId, dispatch])

  if (isLoading || !myOrder || Object.keys(myOrder).length === 0) {
    return (
      <div className='bg-white rounded-[30px] p-10 text-center text-slate-500'>
        Loading order details...
      </div>
    )
  }

  const latestOrderStatus =
    myOrder.delivery_status ||
    (myOrder.statusHistory?.length > 0
      ? myOrder.statusHistory[myOrder.statusHistory.length - 1].status
      : 'N/A')

  const orderDate = myOrder.createdAt
    ? new Date(myOrder.createdAt).toLocaleString()
    : myOrder.date || 'N/A'

  return (
    <div className='bg-white rounded-[30px] border border-slate-100 shadow-sm p-7'>
      <div className='flex justify-between items-start gap-4 md:flex-col mb-8'>
        <div>
          <p className='text-sm uppercase tracking-[4px] font-black text-[#FF6B35]'>
            Order Details
          </p>

          <h2 className='text-3xl font-black text-[#111827] mt-2'>
            #{myOrder.invoiceNumber || myOrder._id}
          </h2>

          <p className='text-slate-500 mt-1'>{orderDate}</p>
        </div>

        <div className='flex gap-3 flex-wrap'>
          <StatusBadge value={myOrder.payment_status} />
          <StatusBadge value={latestOrderStatus} />
        </div>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-1 gap-6 mb-8'>
        <div className='rounded-[24px] bg-[#F8FAFC] border border-slate-100 p-6'>
          <div className='flex items-center gap-3 mb-4'>
            <FiMapPin className='text-[#FF6B35] text-2xl' />
            <h3 className='font-black text-[#111827] text-xl'>
              Delivery Address
            </h3>
          </div>

          <h4 className='font-bold text-[#111827]'>
            {myOrder.shippingInfo?.name || 'N/A'}
          </h4>

          <p className='text-slate-500 leading-7 mt-2'>
            {myOrder.shippingInfo?.address || 'N/A'},{' '}
            {myOrder.shippingInfo?.area || 'N/A'},{' '}
            {myOrder.shippingInfo?.city || 'N/A'},{' '}
            {myOrder.shippingInfo?.province || 'N/A'},{' '}
            {myOrder.shippingInfo?.post || 'N/A'}
          </p>

          <p className='flex items-center gap-2 text-slate-500 mt-3'>
            <FiMail /> {userInfo?.email || 'N/A'}
          </p>

          <p className='text-slate-500 mt-3'>
            Phone: {myOrder.shippingInfo?.phone || 'N/A'}
          </p>
        </div>

        <div className='rounded-[24px] bg-[#F8FAFC] border border-slate-100 p-6'>
          <div className='flex items-center gap-3 mb-4'>
            <FiCreditCard className='text-[#FF6B35] text-2xl' />
            <h3 className='font-black text-[#111827] text-xl'>
              Payment Summary
            </h3>
          </div>

          <div className='flex justify-between py-2 text-slate-600'>
            <span>Subtotal</span>
            <span className='font-black text-[#111827]'>
              ${Number(myOrder.price || 0).toFixed(2)}
            </span>
          </div>

          <div className='flex justify-between py-2 text-slate-600'>
            <span>Shipping Fee</span>
            <span className='font-black text-[#111827]'>
              ${Number(myOrder.shipping_fee || 0).toFixed(2)}
            </span>
          </div>

          <div className='flex justify-between py-2 text-slate-600'>
            <span>Payment Method</span>
            <span className='font-black text-[#111827] capitalize'>
              {myOrder.payment_method || 'N/A'}
            </span>
          </div>

          <div className='flex justify-between pt-4 mt-4 border-t border-slate-200 text-xl'>
            <span className='font-black text-[#111827]'>Total</span>
            <span className='font-black text-[#FF6B35]'>
              ${Number(
                Number(myOrder.price || 0) + Number(myOrder.shipping_fee || 0)
              ).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div>
        <div className='flex items-center gap-3 mb-5'>
          <FiPackage className='text-[#FF6B35] text-2xl' />
          <h2 className='text-2xl font-black text-[#111827]'>
            Products
          </h2>
        </div>

        <div className='flex flex-col gap-4'>
          {myOrder.products?.length > 0 ? (
            myOrder.products.map((p, itemIndex) => {
              const productInfo = p.productId || p
              const price = Number(p.price || productInfo.price || 0)
              const discount = Number(p.discount || productInfo.discount || 0)
              const finalPrice =
                discount > 0 ? price - (price * discount) / 100 : price

              const image =
                productInfo.images?.[0] ||
                p.image ||
                productInfo.image ||
                '/default-product.png'

              return (
                <div
                  key={p._id || itemIndex}
                  className='flex items-center justify-between gap-5 rounded-[24px] bg-white border border-slate-100 p-4 hover:shadow-md transition md:flex-col md:items-start'
                >
                  <div className='flex items-center gap-4'>
                    <div className='w-[88px] h-[88px] rounded-2xl bg-[#F8FAFC] overflow-hidden flex-shrink-0'>
                      <img
                        className='w-full h-full object-contain p-2'
                        src={image}
                        alt={productInfo.name || p.name || 'Product'}
                        onError={e => {
                          e.currentTarget.src = '/default-product.png'
                        }}
                      />
                    </div>

                    <div>
                      <Link
                        to={`/product/details/${productInfo.slug || productInfo._id || p.productId}`}
                        className='font-black text-[#111827] hover:text-[#FF6B35] transition'
                      >
                        {productInfo.name || p.name || 'N/A'}
                      </Link>

                      <p className='text-sm text-slate-500 mt-2'>
                        Brand: {productInfo.brand || 'N/A'} • Quantity: {p.quantity || 0}
                        {p.color && ` • Color: ${p.color}`}
                        {p.size && ` • Size: ${p.size}`}
                      </p>
                    </div>
                  </div>

                  <div className='text-right md:text-left'>
                    <h2 className='text-xl font-black text-[#FF6B35]'>
                      ${finalPrice.toFixed(2)}
                    </h2>

                    {discount > 0 && (
                      <>
                        <p className='text-sm line-through text-slate-400'>
                          ${price.toFixed(2)}
                        </p>
                        <p className='text-xs text-red-500 font-black'>
                          -{discount}%
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )
            })
          ) : (
            <div className='text-center py-10 text-slate-500 font-bold'>
              No products found.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Order