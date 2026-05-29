import React, { useEffect, useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { get_orders } from '../../store/reducers/orderReducer'
import { FiPackage, FiFilter } from 'react-icons/fi'

const ORDER_STATUSES = {
  ALL: 'all',
  PENDING: 'pending',
  PROCESSING: 'processing',
  CONFIRMED: 'confirmed',
  WAREHOUSE: 'warehouse',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
}

const StatusBadge = ({ value }) => {
  const status = value || 'N/A'

  const classes =
    status === 'paid' || status === 'delivered'
      ? 'bg-green-50 text-green-700'
      : status === 'cash'
        ? 'bg-blue-50 text-blue-700'
        : status === 'cancelled' || status === 'unpaid'
          ? 'bg-red-50 text-red-700'
          : 'bg-orange-50 text-orange-700'

  return (
    <span className={`px-3 py-1.5 rounded-full text-xs font-black capitalize ${classes}`}>
      {status}
    </span>
  )
}

const Orders = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { userInfo } = useSelector(state => state.auth)
  const { myOrders = [], isLoading, error } = useSelector(state => state.order)

  const [statusFilter, setStatusFilter] = useState(ORDER_STATUSES.ALL)

  const customerId = userInfo?._id || userInfo?.id

  useEffect(() => {
    if (customerId) {
      dispatch(
        get_orders({
          status: statusFilter,
          customerId
        })
      )
    }
  }, [statusFilter, dispatch, customerId])

  const redirectToPayment = useCallback(
    order => {
      const totalItems = order.products?.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      )

      localStorage.setItem('orderId', order._id)

      navigate('/payment', {
        state: {
          price: Number(order.price || 0) + Number(order.shipping_fee || 0),
          items: totalItems || 0,
          orderId: order._id
        }
      })
    },
    [navigate]
  )

  const getStatus = order => {
    return (
      order.delivery_status ||
      (order.statusHistory?.length > 0
        ? order.statusHistory[order.statusHistory.length - 1].status
        : 'N/A')
    )
  }

  return (
    <div className='bg-white rounded-[30px] border border-slate-100 shadow-sm p-7'>
      <div className='flex justify-between items-center mb-7 md:flex-col md:items-start gap-4'>
        <div className='flex items-center gap-4'>
          <div className='w-14 h-14 rounded-2xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-2xl'>
            <FiPackage />
          </div>

          <div>
            <p className='text-sm uppercase tracking-[4px] font-black text-[#FF6B35]'>
              Orders
            </p>
            <h2 className='text-3xl font-black text-[#111827]'>
              My Orders
            </h2>
          </div>
        </div>

        <div className='relative'>
          <FiFilter className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

          <select
            className='h-[48px] pl-11 pr-5 outline-none border border-slate-200 rounded-full text-slate-600 bg-[#F8FAFC] font-bold'
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value={ORDER_STATUSES.ALL}>All Statuses</option>
            <option value={ORDER_STATUSES.PENDING}>Pending</option>
            <option value={ORDER_STATUSES.PROCESSING}>Processing</option>
            <option value={ORDER_STATUSES.CONFIRMED}>Confirmed</option>
            <option value={ORDER_STATUSES.WAREHOUSE}>Warehouse</option>
            <option value={ORDER_STATUSES.SHIPPED}>Shipped</option>
            <option value={ORDER_STATUSES.DELIVERED}>Delivered</option>
            <option value={ORDER_STATUSES.CANCELLED}>Cancelled</option>
          </select>
        </div>
      </div>

      <div className='relative overflow-x-auto rounded-[24px] border border-slate-100'>
        {isLoading ? (
          <div className='text-center py-12 text-slate-500'>
            Loading orders...
          </div>
        ) : error ? (
          <div className='text-center py-12 text-red-500'>
            Error loading orders: {error}
          </div>
        ) : myOrders.length > 0 ? (
          <table className='w-full text-sm text-left'>
            <thead className='text-xs uppercase bg-[#F8FAFC] text-slate-500'>
              <tr>
                <th className='px-6 py-4'>Order ID</th>
                <th className='px-6 py-4'>Price</th>
                <th className='px-6 py-4'>Payment</th>
                <th className='px-6 py-4'>Order Status</th>
                <th className='px-6 py-4'>Action</th>
              </tr>
            </thead>

            <tbody>
              {myOrders.map(order => {
                const displayStatus = getStatus(order)

                return (
                  <tr key={order._id} className='bg-white border-t border-slate-100'>
                    <td className='px-6 py-4 font-black text-[#111827] whitespace-nowrap'>
                      #{order.invoiceNumber || order._id?.slice(-8)}
                    </td>

                    <td className='px-6 py-4 font-black text-[#111827] whitespace-nowrap'>
                      ${Number(
                        Number(order.price || 0) + Number(order.shipping_fee || 0)
                      ).toFixed(2)}
                    </td>

                    <td className='px-6 py-4 whitespace-nowrap'>
                      <StatusBadge value={order.payment_status} />
                    </td>

                    <td className='px-6 py-4 whitespace-nowrap'>
                      <StatusBadge value={displayStatus} />
                    </td>

                    <td className='px-6 py-4'>
                      <div className='flex gap-2'>
                        <Link
                          to={`/dashboard/order/details/${order._id}`}
                          className='px-4 py-2 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-black'
                        >
                          View
                        </Link>

                        {order.payment_status === 'unpaid' && (
                          <button
                            onClick={() => redirectToPayment(order)}
                            className='px-4 py-2 rounded-full bg-[#FFF0EA] text-[#FF6B35] text-xs font-black'
                          >
                            Pay Now
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        ) : (
          <div className='text-center py-12'>
            <h3 className='text-2xl font-black text-[#111827]'>
              No orders found
            </h3>
            <p className='text-slate-500 mt-2'>
              Your orders will appear here after checkout.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders