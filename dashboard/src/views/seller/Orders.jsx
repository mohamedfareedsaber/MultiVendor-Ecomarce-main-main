import React, { useState, useEffect, useMemo } from 'react'
import { FaEye } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { FiCalendar, FiShoppingCart } from 'react-icons/fi'
import Pagination from '../Pagination'
import Search from '../components/Search'
import { useSelector, useDispatch } from 'react-redux'
import {
  get_seller_orders,
  messageClear
} from '../../store/Reducers/OrderReducer'
import { toast } from 'react-toastify'

const StatusBadge = ({ value }) => {
  const status = value || 'N/A'

  const classes =
    status === 'paid' || status === 'delivered'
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

const getCurrentStatus = orderItem => {
  if (orderItem?.delivery_status) return orderItem.delivery_status

  if (orderItem?.statusHistory?.length > 0) {
    return orderItem.statusHistory[orderItem.statusHistory.length - 1].status
  }

  return 'N/A'
}

const getOrderDate = order => {
  if (order?.createdAt) return new Date(order.createdAt)
  if (order?.date) return new Date(order.date)
  return null
}

const Orders = () => {
  const dispatch = useDispatch()

  const {
    totalOrder,
    myOrders = [],
    successMessage,
    errorMessage,
    isLoading
  } = useSelector(state => state.order)

  const { userInfo } = useSelector(state => state.auth)

  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [parPage, setParPage] = useState(5)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const sellerId = userInfo?._id || userInfo?.id

  useEffect(() => {
    if (sellerId) {
      dispatch(
        get_seller_orders({
          sellerId,
          page: currentPage,
          parPage,
          searchValue
        })
      )
    }
  }, [parPage, currentPage, searchValue, sellerId, dispatch])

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

  const filteredOrders = useMemo(() => {
    let tempOrders = Array.isArray(myOrders) ? [...myOrders] : []

    if (startDate || endDate) {
      const filterStartDate = startDate ? new Date(startDate) : null
      const filterEndDate = endDate ? new Date(endDate) : null

      if (filterEndDate) {
        filterEndDate.setHours(23, 59, 59, 999)
      }

      tempOrders = tempOrders.filter(order => {
        const orderDate = getOrderDate(order)

        if (!orderDate || Number.isNaN(orderDate.getTime())) return false
        if (filterStartDate && orderDate < filterStartDate) return false
        if (filterEndDate && orderDate > filterEndDate) return false

        return true
      })
    }

    return tempOrders
  }, [myOrders, startDate, endDate])

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className='mb-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiShoppingCart />
            Seller Orders
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Orders Management
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Track customer orders and delivery progress.
          </p>
        </div>

        <div className='rounded-[26px] border border-[#E6EAF2] bg-white px-5 py-4 shadow-sm'>
          <p className='text-[11px] font-black uppercase tracking-wider text-[#98A2B3]'>
            Total Orders
          </p>
          <h3 className='mt-1 text-2xl font-black text-[#101828]'>
            {totalOrder || 0}
          </h3>
        </div>
      </div>

      <div className='w-full rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='mb-5 grid grid-cols-1 gap-3 xl:grid-cols-[1.6fr_1fr_1fr]'>
          <Search
            setParPage={setParPage}
            setSearchValue={value => {
              setSearchValue(value)
              setCurrentPage(1)
            }}
            searchValue={searchValue}
          />

          <div className='flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white'>
            <FiCalendar className='text-[#98A2B3]' />
            <input
              className='w-full bg-transparent text-sm font-semibold text-[#101828] outline-none'
              type='date'
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
            />
          </div>

          <div className='flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white'>
            <FiCalendar className='text-[#98A2B3]' />
            <input
              className='w-full bg-transparent text-sm font-semibold text-[#101828] outline-none'
              type='date'
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
            />
          </div>
        </div>

        <div className='relative overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
          <table className='w-full text-left text-sm text-[#667085]'>
            <thead className='border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs uppercase text-[#667085]'>
              <tr>
                <th className='px-4 py-4 font-black'>Order ID</th>
                <th className='px-4 py-4 font-black'>Price</th>
                <th className='px-4 py-4 font-black'>Payment</th>
                <th className='px-4 py-4 font-black'>Status</th>
                <th className='px-4 py-4 font-black'>Date</th>
                <th className='px-4 py-4 font-black'>Action</th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan='6' className='py-10 text-center font-black text-[#98A2B3]'>
                    Loading orders...
                  </td>
                </tr>
              ) : filteredOrders.length > 0 ? (
                filteredOrders.map(order => {
                  const orderDate = getOrderDate(order)

                  return (
                    <tr
                      key={order._id}
                      className='border-b border-[#E6EAF2] last:border-0 transition-all duration-300 hover:bg-[#F8FAFC]'
                    >
                      <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                        #{order.invoiceNumber || order._id}
                      </td>

                      <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                        ${Number(order.price || 0).toFixed(2)}
                      </td>

                      <td className='whitespace-nowrap px-4 py-4'>
                        <StatusBadge value={order.payment_status} />
                      </td>

                      <td className='whitespace-nowrap px-4 py-4'>
                        <StatusBadge value={getCurrentStatus(order)} />
                      </td>

                      <td className='whitespace-nowrap px-4 py-4 font-semibold'>
                        {orderDate ? orderDate.toLocaleDateString() : 'N/A'}
                      </td>

                      <td className='whitespace-nowrap px-4 py-4'>
                        <Link
                          to={`/seller/dashboard/order/details/${order._id}`}
                          className='inline-flex h-10 w-10 items-center justify-center rounded-[16px] border border-[#BBF7D0] bg-[#ECFDF3] text-[#039855] transition-all hover:-translate-y-1 hover:bg-[#039855] hover:text-white'
                        >
                          <FaEye />
                        </Link>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan='6' className='py-10 text-center font-black text-[#98A2B3]'>
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalOrder > parPage && (
          <div className='flex justify-end mt-5'>
            <Pagination
              pageNumber={currentPage}
              setPageNumber={setCurrentPage}
              totalItem={totalOrder}
              parPage={parPage}
              showItem={3}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders