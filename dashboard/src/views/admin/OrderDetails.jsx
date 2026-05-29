import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { FaPrint } from 'react-icons/fa'
import { FiPackage, FiMapPin, FiCreditCard, FiClock } from 'react-icons/fi'
import {
  get_admin_order,
  admin_order_status_update,
  admin_payment_paid,
  messageClear
} from '../../store/Reducers/OrderReducer'

const StatusBadge = ({ value }) => {
  const status = value || 'N/A'

  const classes =
    status === 'delivered' || status === 'paid'
      ? 'bg-[#ECFDF3] text-[#039855] border-[#BBF7D0]'
      : status === 'cash'
        ? 'bg-[#EFF6FF] text-[#2563EB] border-[#DBEAFE]'
        : status === 'cancelled' || status === 'unpaid'
          ? 'bg-[#FFF1F3] text-[#E11D48] border-[#FECDD3]'
          : 'bg-[#FFF7ED] text-[#F97316] border-[#FED7AA]'

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-black capitalize ${classes}`}>
      {status}
    </span>
  )
}

const ProductItem = ({ p }) => {
  const product = p.productId || {}

  const image =
    product?.images?.[0] ||
    p?.image ||
    product?.image ||
    '/default-product.png'

  return (
    <div className='flex gap-3 rounded-[22px] border border-[#E6EAF2] bg-[#F8FAFC] p-3'>
      <img
        className='h-14 w-14 rounded-[18px] object-cover border-2 border-white shadow-sm'
        src={image}
        alt={product?.name || p?.name || 'Product Image'}
        onError={e => {
          e.currentTarget.src = '/default-product.png'
        }}
      />

      <div className='flex-1'>
        <h3 className='font-black text-[#101828]'>
          {product?.name || p?.name || 'N/A'}
        </h3>

        <div className='mt-1 flex flex-wrap gap-3 text-xs font-bold text-[#667085]'>
          <span>Brand: {product?.brand || 'N/A'}</span>
          <span>Qty: {p.quantity || 0}</span>
          <span>Price: ${Number(p.price || 0).toFixed(2)}</span>
          {p.color && <span>Color: {p.color}</span>}
          {p.size && <span>Size: {p.size}</span>}
        </div>
      </div>
    </div>
  )
}

const getOrderDate = order => {
  if (order?.createdAt) return new Date(order.createdAt)
  if (order?.date) return new Date(order.date)
  return null
}

const OrderDetails = () => {
  const { orderId } = useParams()
  const dispatch = useDispatch()

  const {
    order = {},
    errorMessage,
    successMessage,
    isLoading
  } = useSelector(state => state.order)

  const [status, setStatus] = useState('pending')
  const [updating, setUpdating] = useState(false)
  const [paymentUpdating, setPaymentUpdating] = useState(false)

  useEffect(() => {
    if (orderId) {
      dispatch(get_admin_order(orderId))
    }
  }, [orderId, dispatch])

  useEffect(() => {
    if (order?.delivery_status) {
      setStatus(order.delivery_status)
    } else if (order?.statusHistory?.length > 0) {
      setStatus(order.statusHistory[order.statusHistory.length - 1].status)
    } else {
      setStatus('pending')
    }
  }, [order])

  const status_update = async e => {
    const newStatus = e.target.value

    if (!orderId) return

    setStatus(newStatus)
    setUpdating(true)

    const result = await dispatch(
      admin_order_status_update({
        orderId,
        info: {
          status: newStatus
        }
      })
    )

    setUpdating(false)

    if (admin_order_status_update.fulfilled.match(result)) {
      dispatch(get_admin_order(orderId))
    } else {
      setStatus(order?.delivery_status || 'pending')
    }
  }

  const confirmCashPayment = async () => {
    if (!orderId) return

    setPaymentUpdating(true)

    const result = await dispatch(admin_payment_paid(orderId))

    setPaymentUpdating(false)

    if (admin_payment_paid.fulfilled.match(result)) {
      dispatch(get_admin_order(orderId))
    }
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
    }

    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }
  }, [successMessage, errorMessage, dispatch])

  if (isLoading && !order?._id) {
    return (
      <div className='flex h-screen w-full items-center justify-center bg-[#F4F7FB]'>
        <div className='rounded-[26px] bg-white px-6 py-5 font-black text-[#667085] shadow-xl'>
          Loading order details...
        </div>
      </div>
    )
  }

  if (!order?._id) {
    return (
      <div className='flex h-screen w-full items-center justify-center bg-[#F4F7FB]'>
        <div className='rounded-[26px] bg-white px-6 py-5 font-black text-[#667085] shadow-xl'>
          Order not found.
        </div>
      </div>
    )
  }

  const orderDate = getOrderDate(order)

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>
        {`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(18px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <div className='mb-7 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiPackage />
            Order Details
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Order #{order.invoiceNumber || order._id}
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Date: {orderDate ? orderDate.toLocaleString() : 'N/A'}
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-3'>
          <select
            onChange={status_update}
            value={status || 'pending'}
            disabled={updating}
            className='h-12 rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-black text-[#101828] outline-none transition-all focus:border-[#2563EB] disabled:cursor-not-allowed disabled:bg-[#F8FAFC] disabled:text-[#98A2B3]'
          >
            <option value='pending'>Pending</option>
            <option value='processing'>Processing</option>
            <option value='warehouse'>Warehouse</option>
            <option value='shipped'>Shipped</option>
            <option value='delivered'>Delivered</option>
            <option value='cancelled'>Cancelled</option>
          </select>

          {order.payment_status !== 'paid' && (
            <button
              onClick={confirmCashPayment}
              disabled={paymentUpdating}
              className='inline-flex h-12 items-center justify-center gap-2 rounded-[18px] bg-[#039855] px-5 text-sm font-black text-white shadow-xl shadow-green-900/15 transition-all hover:bg-[#027A48] disabled:cursor-not-allowed disabled:opacity-60'
            >
              {paymentUpdating ? 'Confirming...' : 'Confirm Cash Paid'}
            </button>
          )}

          <Link
            to={`/admin/dashboard/order/invoice/${orderId}`}
            state={{ orderData: order }}
            className='inline-flex h-12 items-center justify-center gap-2 rounded-[18px] bg-[#101828] px-5 text-sm font-black text-white shadow-xl shadow-slate-900/15 transition-all hover:bg-[#2563EB]'
          >
            <FaPrint />
            Print Invoice
          </Link>
        </div>
      </div>

      <div className='grid grid-cols-1 xl:grid-cols-[34%_66%] gap-6'>
        <div className='space-y-6'>
          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#EFF6FF] text-[#2563EB]'>
                <FiMapPin />
              </div>

              <h2 className='text-xl font-black text-[#101828]'>
                Shipping Info
              </h2>
            </div>

            <div className='space-y-2 text-sm font-semibold text-[#667085]'>
              <p className='font-black text-[#101828]'>
                {order.shippingInfo?.name || 'N/A'}
              </p>
              <p>
                {order.shippingInfo?.address || 'N/A'},{' '}
                {order.shippingInfo?.province || 'N/A'},{' '}
                {order.shippingInfo?.city || 'N/A'},{' '}
                {order.shippingInfo?.area || 'N/A'}
              </p>
              <p>Post: {order.shippingInfo?.post || 'N/A'}</p>
              <p>Phone: {order.shippingInfo?.phone || 'N/A'}</p>
            </div>
          </div>

          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.7s_ease-out_both]'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#ECFDF3] text-[#039855]'>
                <FiCreditCard />
              </div>

              <h2 className='text-xl font-black text-[#101828]'>
                Payment Info
              </h2>
            </div>

            <div className='space-y-3 text-sm font-semibold text-[#667085]'>
              <p>
                Status: <StatusBadge value={order.payment_status} />
              </p>
              <p>
                Method:{' '}
                <span className='font-black capitalize text-[#101828]'>
                  {order.payment_method || 'N/A'}
                </span>
              </p>
              <p className='text-lg font-black text-[#101828]'>
                Amount: ${Number(order.price || 0).toFixed(2)}
              </p>
              <p className='text-sm font-black text-[#667085]'>
                Shipping Fee: ${Number(order.shipping_fee || 0).toFixed(2)}
              </p>
            </div>
          </div>

          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
            <h2 className='mb-4 text-xl font-black text-[#101828]'>
              Overall Products
            </h2>

            <div className='max-h-[310px] space-y-3 overflow-y-auto pr-1'>
              {order.products?.length > 0 ? (
                order.products.map((p, i) => (
                  <ProductItem key={p._id || p.productId?._id || i} p={p} />
                ))
              ) : (
                <p className='font-bold text-[#98A2B3]'>No products listed.</p>
              )}
            </div>
          </div>
        </div>

        <div className='space-y-6'>
          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
            <h2 className='mb-5 text-xl font-black text-[#101828]'>
              Seller Orders
            </h2>

            <div className='max-h-[560px] space-y-5 overflow-y-auto pr-1'>
              {order.suborders?.length > 0 ? (
                order.suborders.map((o, i) => (
                  <div
                    key={o._id || i}
                    className='rounded-[28px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'
                  >
                    <div className='mb-4 flex items-center justify-between gap-3'>
                      <h3 className='font-black text-[#101828]'>
                        Seller {i + 1}: {o.sellerId?.shopName || 'Unknown Seller'}
                      </h3>

                      <StatusBadge
                        value={
                          o.delivery_status ||
                          o.statusHistory?.[o.statusHistory.length - 1]?.status
                        }
                      />
                    </div>

                    <div className='space-y-3'>
                      {o.products?.length > 0 ? (
                        o.products.map((p, j) => (
                          <ProductItem key={p._id || p.productId?._id || j} p={p} />
                        ))
                      ) : (
                        <p className='font-bold text-[#98A2B3]'>
                          No products for this seller.
                        </p>
                      )}
                    </div>

                    <div className='mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EAF2] pt-4 text-sm font-bold text-[#667085]'>
                      <p>
                        Subtotal:{' '}
                        <span className='font-black text-[#101828]'>
                          ${Number(o.price || 0).toFixed(2)}
                        </span>
                      </p>

                      <p>
                        Payment: <StatusBadge value={o.payment_status} />
                      </p>

                      <p>
                        Invoice:{' '}
                        <span className='font-black text-[#101828]'>
                          {o.invoiceNumber || o._id}
                        </span>
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className='font-black text-[#E11D48]'>
                  No seller suborders found.
                </p>
              )}
            </div>
          </div>

          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#FFF7ED] text-[#F97316]'>
                <FiClock />
              </div>

              <h2 className='text-xl font-black text-[#101828]'>
                Status History
              </h2>
            </div>

            {order.statusHistory?.length > 0 ? (
              <ul className='space-y-3'>
                {[...order.statusHistory].reverse().map((h, i) => (
                  <li
                    key={i}
                    className='flex items-center justify-between rounded-[22px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-3'
                  >
                    <span className='font-black capitalize text-[#101828]'>
                      {h.status || 'N/A'}
                    </span>

                    <span className='text-sm font-bold text-[#667085]'>
                      {h.date ? new Date(h.date).toLocaleString() : 'N/A'}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className='font-bold text-[#98A2B3]'>
                No order status history available.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetails