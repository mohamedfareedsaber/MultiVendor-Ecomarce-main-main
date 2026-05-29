import React, { useState, useEffect, useMemo } from 'react'
import { MdKeyboardArrowDown } from 'react-icons/md'
import { FiSearch, FiCalendar, FiShoppingCart, FiEye } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Pagination from '../Pagination'
import { useSelector, useDispatch } from 'react-redux'
import { get_admin_orders } from '../../store/Reducers/OrderReducer'

const StatusBadge = ({ value }) => {
  const status = value || 'N/A'

  const classes =
    status === 'paid' || status === 'delivered'
      ? 'border-[#BBF7D0] bg-[#ECFDF3] text-[#039855]'
      : status === 'cash'
        ? 'border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]'
        : status === 'cancelled' || status === 'unpaid'
          ? 'border-[#FECDD3] bg-[#FFF1F3] text-[#E11D48]'
          : 'border-[#FED7AA] bg-[#FFF7ED] text-[#F97316]'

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
    isLoading
  } = useSelector(state => state.order)

  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [parPage, setParPage] = useState(5)
  const [expandedOrder, setExpandedOrder] = useState(null)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  useEffect(() => {
    dispatch(
      get_admin_orders({
        parPage: Number(parPage),
        page: Number(currentPage),
        searchValue
      })
    )
  }, [parPage, currentPage, searchValue, dispatch])

  const toggleOrder = orderId => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId)
  }

  const filteredOrders = useMemo(() => {
    let tempOrders = Array.isArray(myOrders) ? [...myOrders] : []

    if (searchValue && searchValue.trim() !== '') {
      const lower = searchValue.toLowerCase()

      tempOrders = tempOrders.filter(
        order =>
          order.invoiceNumber?.toLowerCase().includes(lower) ||
          order._id?.toLowerCase().includes(lower) ||
          order.shippingInfo?.name?.toLowerCase().includes(lower) ||
          order.shippingInfo?.phone?.includes(searchValue) ||
          order.products?.some(p =>
            (p.name || p.productId?.name || '').toLowerCase().includes(lower)
          )
      )
    }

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
  }, [myOrders, searchValue, startDate, endDate])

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

      <div className='mb-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiShoppingCart />
            Ecommerce Orders
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Orders Management
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Track customer orders, payments, delivery status and suborders.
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

      <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='mb-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4'>
          <select
            onChange={e => {
              setParPage(Number(e.target.value))
              setCurrentPage(1)
            }}
            value={parPage}
            className='h-12 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-black text-[#101828] outline-none transition-all focus:border-[#2563EB] focus:bg-white'
          >
            <option value='5'>5 rows</option>
            <option value='15'>15 rows</option>
            <option value='25'>25 rows</option>
          </select>

          <div className='flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white'>
            <FiSearch className='text-[#98A2B3]' />

            <input
              className='w-full bg-transparent text-sm font-semibold text-[#101828] outline-none placeholder:text-[#98A2B3]'
              type='text'
              placeholder='Search order, client, phone...'
              value={searchValue}
              onChange={e => {
                setSearchValue(e.target.value)
                setCurrentPage(1)
              }}
            />
          </div>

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
          <div className='min-w-[980px] text-sm text-[#667085]'>
            <div className='grid grid-cols-[1.3fr_.7fr_.9fr_1fr_1fr_.7fr_60px] border-b border-[#E6EAF2] bg-[#F8FAFC] px-4 text-xs font-black uppercase'>
              <div className='py-4'>Order ID</div>
              <div className='py-4'>Price</div>
              <div className='py-4'>Date</div>
              <div className='py-4'>Payment</div>
              <div className='py-4'>Status</div>
              <div className='py-4'>Action</div>
              <div className='py-4'></div>
            </div>

            {isLoading ? (
              <div className='py-10 text-center font-black text-[#98A2B3]'>
                Loading orders...
              </div>
            ) : filteredOrders.length > 0 ? (
              filteredOrders.map(o => {
                const orderDate = getOrderDate(o)

                return (
                  <div key={o._id}>
                    <div className='grid grid-cols-[1.3fr_.7fr_.9fr_1fr_1fr_.7fr_60px] items-center border-b border-[#E6EAF2] px-4 transition-all hover:bg-[#F8FAFC]'>
                      <div className='py-4 font-black text-[#101828]'>
                        {o.invoiceNumber || o._id}
                      </div>

                      <div className='py-4 font-black text-[#101828]'>
                        ${Number(o.price || 0).toFixed(2)}
                      </div>

                      <div className='py-4 font-semibold'>
                        {orderDate ? orderDate.toLocaleDateString() : 'N/A'}
                      </div>

                      <div className='py-4'>
                        <StatusBadge value={o.payment_status} />
                      </div>

                      <div className='py-4'>
                        <StatusBadge value={getCurrentStatus(o)} />
                      </div>

                      <div className='py-4'>
                        <Link
                          to={`/admin/dashboard/order/details/${o._id}`}
                          className='inline-flex items-center gap-2 rounded-[16px] bg-[#101828] px-4 py-2 text-xs font-black text-white transition-all hover:bg-[#2563EB]'
                        >
                          <FiEye />
                          View
                        </Link>
                      </div>

                      <button
                        onClick={() => toggleOrder(o._id)}
                        className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#F8FAFC] text-[#667085] transition-all hover:bg-[#EFF6FF] hover:text-[#2563EB]'
                      >
                        <MdKeyboardArrowDown
                          className={`transition-all duration-300 ${
                            expandedOrder === o._id ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <div
                      className={`overflow-hidden border-b border-[#E6EAF2] bg-[#F8FAFC] transition-all duration-300 ${
                        expandedOrder === o._id
                          ? 'max-h-[500px] opacity-100'
                          : 'max-h-0 opacity-0'
                      }`}
                    >
                      {o.suborders && o.suborders.length > 0 ? (
                        o.suborders.map(so => {
                          const subDate = getOrderDate(so)

                          return (
                            <div
                              key={so._id}
                              className='grid grid-cols-[1.3fr_.7fr_.9fr_1fr_1fr_1.3fr] items-center gap-3 px-6 py-4 text-sm'
                            >
                              <div className='font-black text-[#101828]'>
                                {so.invoiceNumber || so._id}
                              </div>

                              <div className='font-black'>
                                ${Number(so.price || 0).toFixed(2)}
                              </div>

                              <div>
                                {subDate ? subDate.toLocaleDateString() : 'N/A'}
                              </div>

                              <div>
                                <StatusBadge value={so.payment_status} />
                              </div>

                              <div>
                                <StatusBadge value={getCurrentStatus(so)} />
                              </div>

                              <div className='text-[#98A2B3] font-black'>
                                Suborder
                              </div>
                            </div>
                          )
                        })
                      ) : (
                        <div className='py-5 text-center font-black text-[#E11D48]'>
                          No suborders found
                        </div>
                      )}
                    </div>
                  </div>
                )
              })
            ) : (
              <div className='py-10 text-center font-black text-[#98A2B3]'>
                No orders found
              </div>
            )}
          </div>
        </div>

        {totalOrder > parPage && (
          <div className='w-full flex justify-end mt-5'>
            <Pagination
              pageNumber={currentPage}
              setPageNumber={setCurrentPage}
              totalItem={totalOrder}
              parPage={parPage}
              showItem={Math.min(4, totalOrder)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders