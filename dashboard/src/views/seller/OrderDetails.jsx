import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { FaPrint } from 'react-icons/fa'
import { FiPackage, FiMapPin, FiCreditCard, FiClock } from 'react-icons/fi'
import {
  get_seller_order,
  seller_order_status_update,
  messageClear
} from '../../store/Reducers/OrderReducer'

const StatusBadge = ({ value }) => {
  const status = value || 'N/A'

  const classes =
    status === 'delivered' || status === 'paid'
      ? 'bg-[#ECFDF3] text-[#039855] border-[#BBF7D0]'
      : status === 'cancelled' || status === 'unpaid'
        ? 'bg-[#FFF1F3] text-[#E11D48] border-[#FECDD3]'
        : status === 'cash'
          ? 'bg-[#EFF6FF] text-[#2563EB] border-[#DBEAFE]'
          : 'bg-[#FFF7ED] text-[#F97316] border-[#FED7AA]'

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-black capitalize ${classes}`}>
      {status}
    </span>
  )
}

const ProductItem = ({ item }) => {
  const product = item.productId || {}

  const image =
    product?.images?.[0] ||
    item?.image ||
    product?.image ||
    '/default-product.png'

  return (
    <div className='flex gap-3 rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-3 transition-all hover:bg-white hover:shadow-sm'>
      <img
        className='h-16 w-16 rounded-[20px] border-2 border-white object-cover shadow-sm'
        src={image}
        alt={product?.name || item?.name || 'Product image'}
        onError={e => {
          e.currentTarget.src = '/default-product.png'
        }}
      />

      <div className='min-w-0 flex-1'>
        <h4 className='truncate font-black text-[#101828]'>
          {product?.name || item?.name || 'N/A'}
        </h4>

        <div className='mt-2 flex flex-wrap gap-3 text-xs font-bold text-[#667085]'>
          <span>Brand: {product?.brand || 'N/A'}</span>
          <span>Qty: {item?.quantity || 0}</span>
          <span>Price: ${Number(item?.price || 0).toFixed(2)}</span>
          {item?.color && <span>Color: {item.color}</span>}
          {item?.size && <span>Size: {item.size}</span>}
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

const getLatestStatus = order => {
  if (order?.delivery_status) return order.delivery_status

  if (order?.statusHistory?.length > 0) {
    return order.statusHistory[order.statusHistory.length - 1].status
  }

  return 'pending'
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

  useEffect(() => {
    if (orderId) {
      dispatch(get_seller_order(orderId))
    }
  }, [orderId, dispatch])

  useEffect(() => {
    setStatus(getLatestStatus(order))
  }, [order])

  const status_update = async e => {
    const newStatus = e.target.value

    if (!order?._id) {
      toast.error('Order is not loaded yet.')
      return
    }

    setStatus(newStatus)
    setUpdating(true)

    const result = await dispatch(
      seller_order_status_update({
        orderId: order._id,
        status: newStatus
      })
    )

    setUpdating(false)

    if (seller_order_status_update.fulfilled.match(result)) {
      dispatch(get_seller_order(orderId))
    } else {
      setStatus(getLatestStatus(order))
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
      <div className='flex min-h-[calc(100vh-120px)] items-center justify-center px-3 md:px-7 py-6'>
        <div className='rounded-[28px] border border-white bg-white/90 px-7 py-5 font-black text-[#667085] shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
          Loading order details...
        </div>
      </div>
    )
  }

  if (!order?._id) {
    return (
      <div className='flex min-h-[calc(100vh-120px)] items-center justify-center px-3 md:px-7 py-6'>
        <div className='rounded-[28px] border border-white bg-white/90 px-7 py-5 font-black text-[#667085] shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
          Order not found.
        </div>
      </div>
    )
  }

  const orderDate = getOrderDate(order)

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className='mb-7 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiPackage />
            Seller Order
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Order #{order?.invoiceNumber || order?._id}
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            {orderDate ? orderDate.toLocaleString() : 'N/A'}
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-3'>
          <select
            onChange={status_update}
            value={status}
            disabled={updating || status === 'delivered' || status === 'cancelled'}
            className='h-12 rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-black text-[#101828] outline-none transition-all focus:border-[#2563EB] disabled:cursor-not-allowed disabled:bg-[#F8FAFC] disabled:text-[#98A2B3]'
          >
            <option value='pending'>Pending</option>
            <option value='processing'>Processing</option>
            <option value='warehouse'>Processing Warehouse</option>
            <option value='shipped'>Shipped</option>
            <option value='delivered'>Delivered</option>
            <option value='cancelled'>Cancelled</option>
          </select>

          <Link
            to={`/seller/dashboard/order/invoice/${orderId}`}
            state={{ orderData: order }}
            className='inline-flex h-12 items-center justify-center gap-2 rounded-[18px] bg-[#101828] px-5 text-sm font-black text-white shadow-xl shadow-slate-900/15 transition-all hover:bg-[#2563EB] hover:-translate-y-1'
          >
            <FaPrint />
            Print Invoice
          </Link>
        </div>
      </div>

      <div className='mb-6 grid grid-cols-1 gap-4 md:grid-cols-3 animate-[fadeUp_.6s_ease-out_both]'>
        <div className='rounded-[30px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
          <p className='text-xs font-black uppercase tracking-wider text-[#98A2B3]'>
            Total Amount
          </p>
          <h3 className='mt-2 text-3xl font-black text-[#101828]'>
            ${Number(order?.price || 0).toFixed(2)}
          </h3>
        </div>

        <div className='rounded-[30px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
          <p className='text-xs font-black uppercase tracking-wider text-[#98A2B3]'>
            Payment Status
          </p>
          <div className='mt-3'>
            <StatusBadge value={order?.payment_status} />
          </div>
        </div>

        <div className='rounded-[30px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
          <p className='text-xs font-black uppercase tracking-wider text-[#98A2B3]'>
            Delivery Status
          </p>
          <div className='mt-3'>
            <StatusBadge value={status} />
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 xl:grid-cols-[38%_62%] gap-6'>
        <div className='space-y-6'>
          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.7s_ease-out_both]'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#EFF6FF] text-[#2563EB]'>
                <FiMapPin />
              </div>

              <h2 className='text-xl font-black text-[#101828]'>
                Shipping Information
              </h2>
            </div>

            {order?.shippingInfo ? (
              <div className='space-y-3 text-sm font-semibold text-[#667085]'>
                <p><span className='font-black text-[#101828]'>Name:</span> {order.shippingInfo.name || 'N/A'}</p>
                <p><span className='font-black text-[#101828]'>Address:</span> {order.shippingInfo.address || 'N/A'}</p>
                <p><span className='font-black text-[#101828]'>City:</span> {order.shippingInfo.city || 'N/A'}</p>
                <p><span className='font-black text-[#101828]'>Province:</span> {order.shippingInfo.province || 'N/A'}</p>
                <p><span className='font-black text-[#101828]'>Area:</span> {order.shippingInfo.area || 'N/A'}</p>
                <p><span className='font-black text-[#101828]'>Post:</span> {order.shippingInfo.post || 'N/A'}</p>
                <p><span className='font-black text-[#101828]'>Phone:</span> {order.shippingInfo.phone || 'N/A'}</p>
              </div>
            ) : (
              <p className='font-black text-[#E11D48]'>
                No shipping information available.
              </p>
            )}
          </div>

          <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.8s_ease-out_both]'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#ECFDF3] text-[#039855]'>
                <FiCreditCard />
              </div>

              <h2 className='text-xl font-black text-[#101828]'>
                Payment Summary
              </h2>
            </div>

            <div className='space-y-3 text-sm font-semibold text-[#667085]'>
              <p>
                Payment: <StatusBadge value={order?.payment_status} />
              </p>
              <p>
                Method:{' '}
                <span className='font-black capitalize text-[#101828]'>
                  {order?.payment_method || 'N/A'}
                </span>
              </p>
              <p className='text-lg font-black text-[#101828]'>
                Total: ${Number(order?.price || 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.7s_ease-out_both]'>
          <h2 className='mb-5 text-xl font-black text-[#101828]'>
            Products in This Order
          </h2>

          {order?.products?.length > 0 ? (
            <div className='max-h-[430px] space-y-3 overflow-y-auto pr-1'>
              {order.products.map((item, index) => (
                <ProductItem key={item._id || index} item={item} />
              ))}
            </div>
          ) : (
            <p className='font-black text-[#E11D48]'>
              No products found for this order.
            </p>
          )}
        </div>
      </div>

      <div className='mt-6 rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.8s_ease-out_both]'>
        <div className='mb-4 flex items-center gap-3'>
          <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#FFF7ED] text-[#F97316]'>
            <FiClock />
          </div>

          <h2 className='text-xl font-black text-[#101828]'>
            Order Status History
          </h2>
        </div>

        {order.statusHistory?.length > 0 ? (
          <ul className='space-y-3'>
            {[...order.statusHistory].reverse().map((h, i) => (
              <li
                key={i}
                className='flex flex-col gap-2 rounded-[22px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-3 sm:flex-row sm:items-center sm:justify-between'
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
            No status history available.
          </p>
        )}
      </div>
    </div>
  )
}

export default OrderDetails