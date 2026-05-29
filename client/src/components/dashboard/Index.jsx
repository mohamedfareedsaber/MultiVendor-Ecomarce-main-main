import React, { useEffect } from 'react'
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { FiClock, FiXCircle, FiArrowRight } from 'react-icons/fi'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { get_dashboard_index_data } from '../../store/reducers/dashboardReducer'

const Index = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { userInfo } = useSelector(state => state.auth)
  const {
    totalOrder = 0,
    pendingOrder = 0,
    recentOrders = [],
    cancelledOrder = 0
  } = useSelector(state => state.dashboard)

  useEffect(() => {
    if (userInfo?.id) {
      dispatch(get_dashboard_index_data(userInfo.id))
    }
  }, [dispatch, userInfo?.id])

  const redirectToPayment = order => {
    let items = 0

    order.products?.forEach(group => {
      group.products?.forEach(item => {
        items += item.quantity || 0
      })
    })

    navigate('/payment', {
      state: {
        price: order.price,
        items,
        orderId: order._id
      }
    })
  }

  const cards = [
    {
      title: 'Total Orders',
      value: totalOrder,
      icon: AiOutlineShoppingCart,
      color: 'bg-[#EAFBF0] text-[#16A34A]'
    },
    {
      title: 'Pending Orders',
      value: pendingOrder,
      icon: FiClock,
      color: 'bg-[#EEF2FF] text-[#4F46E5]'
    },
    {
      title: 'Cancelled Orders',
      value: cancelledOrder,
      icon: FiXCircle,
      color: 'bg-[#FFF0EA] text-[#FF6B35]'
    }
  ]

  return (
    <div className="space-y-7">
      <div className="grid grid-cols-3 md:grid-cols-1 gap-6">
        {cards.map((card, i) => {
          const Icon = card.icon

          return (
            <div
              key={i}
              className="bg-white rounded-[30px] border border-slate-100 p-7 shadow-sm hover:shadow-[0_25px_70px_rgba(15,23,42,0.08)] transition"
            >
              <div className="flex items-center justify-between">
                <div className={`w-14 h-14 rounded-2xl flex justify-center items-center text-2xl ${card.color}`}>
                  <Icon />
                </div>

                <span className="text-sm font-black text-slate-400 uppercase tracking-[3px]">
                  0{i + 1}
                </span>
              </div>

              <h2 className="text-4xl font-black text-[#111827] mt-6">
                {card.value}
              </h2>

              <p className="text-slate-500 font-medium mt-1">
                {card.title}
              </p>
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-[30px] border border-slate-100 p-7 shadow-sm">
        <div className="flex justify-between items-center mb-6 md:flex-col md:items-start gap-3">
          <div>
            <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
              Dashboard
            </p>
            <h2 className="text-3xl font-black text-[#111827]">
              Recent Orders
            </h2>
          </div>

          <Link
            to="/dashboard/my-orders"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition"
          >
            View All <FiArrowRight />
          </Link>
        </div>

        <div className="relative overflow-x-auto rounded-[24px] border border-slate-100">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-[#F8FAFC] text-slate-500">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.length > 0 ? (
                recentOrders.map(order => (
                  <tr key={order._id} className="bg-white border-t border-slate-100">
                    <td className="px-6 py-4 font-black text-[#111827] whitespace-nowrap">
                      #{order._id?.slice(-8)}
                    </td>

                    <td className="px-6 py-4 font-black text-[#111827]">
                      ${Number(order.price || 0).toFixed(2)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-black ${
                          order.payment_status === 'paid'
                            ? 'bg-green-50 text-green-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {order.payment_status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className="px-3 py-1.5 rounded-full text-xs font-black bg-orange-50 text-orange-700">
                        {order.delivery_status || 'pending'}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Link
                          to={`/dashboard/order/details/${order._id}`}
                          className="px-3 py-1.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-black"
                        >
                          View
                        </Link>

                        {order.payment_status !== 'paid' && (
                          <button
                            onClick={() => redirectToPayment(order)}
                            className="px-3 py-1.5 rounded-full bg-[#FFF0EA] text-[#FF6B35] text-xs font-black"
                          >
                            Pay Now
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-slate-500">
                    No recent orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Index