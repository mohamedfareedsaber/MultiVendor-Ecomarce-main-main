import React, { useEffect, useState } from 'react'
import { FaEye } from 'react-icons/fa'
import { FiUsers, FiSearch, FiFilter } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Pagination from '../Pagination'
import { useSelector, useDispatch } from 'react-redux'
import { get_all_sellers } from '../../store/Reducers/sellerReducer'

const Badge = ({ value, type }) => {
  const status = value || 'N/A'

  const classes =
    status === 'active'
      ? 'border-[#BBF7D0] bg-[#ECFDF3] text-[#039855]'
      : status === 'deactive' || status === 'inactive'
        ? 'border-[#FECDD3] bg-[#FFF1F3] text-[#E11D48]'
        : 'border-[#FED7AA] bg-[#FFF7ED] text-[#F97316]'

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-black capitalize ${classes}`}
    >
      {status}
    </span>
  )
}

const SellerRequest = () => {
  const dispatch = useDispatch()

  const { sellers = [], totalSeller } = useSelector(state => state.seller)

  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [parPage, setParPage] = useState(5)

  const [status, setStatus] = useState('all')
  const [payment, setPayment] = useState('all')

  useEffect(() => {
    dispatch(
      get_all_sellers({
        parPage,
        searchValue,
        page: currentPage,
        status,
        payment
      })
    )
  }, [parPage, searchValue, currentPage, status, payment, dispatch])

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
            <FiUsers />
            Seller Management
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            All Sellers
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Manage all seller accounts and payment activation.
          </p>
        </div>

        <div className='rounded-[26px] border border-[#E6EAF2] bg-white px-5 py-4 shadow-sm'>
          <p className='text-[11px] font-black uppercase tracking-wider text-[#98A2B3]'>
            Total Sellers
          </p>

          <h3 className='mt-1 text-2xl font-black text-[#101828]'>
            {totalSeller || 0}
          </h3>
        </div>
      </div>

      <div className='w-full rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>

        <div className='mb-5 grid grid-cols-1 gap-3 lg:grid-cols-4'>

          <div className='flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4'>
            <FiSearch className='text-[#98A2B3]' />

            <input
              onChange={e => setSearchValue(e.target.value)}
              value={searchValue}
              className='w-full bg-transparent text-sm font-semibold text-[#101828] outline-none'
              type='text'
              placeholder='Search seller...'
            />
          </div>

          <div className='flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4'>
            <FiFilter className='text-[#98A2B3]' />

            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className='w-full bg-transparent text-sm font-black text-[#101828] outline-none'
            >
              <option value='all'>All Status</option>
              <option value='active'>Active</option>
              <option value='deactive'>Deactive</option>
              <option value='pending'>Pending</option>
            </select>
          </div>

          <div className='flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4'>
            <FiFilter className='text-[#98A2B3]' />

            <select
              value={payment}
              onChange={e => setPayment(e.target.value)}
              className='w-full bg-transparent text-sm font-black text-[#101828] outline-none'
            >
              <option value='all'>All Payment</option>
              <option value='active'>Payment Active</option>
              <option value='inactive'>Payment Inactive</option>
            </select>
          </div>

          <select
            value={parPage}
            onChange={e => setParPage(parseInt(e.target.value))}
            className='h-12 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-black text-[#101828] outline-none'
          >
            <option value='5'>5 rows</option>
            <option value='15'>15 rows</option>
            <option value='25'>25 rows</option>
          </select>
        </div>

        <div className='relative overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
          <table className='w-full text-left text-sm text-[#667085]'>
            <thead className='border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs uppercase text-[#667085]'>
              <tr>
                <th className='px-4 py-4 font-black'>No</th>
                <th className='px-4 py-4 font-black'>Image</th>
                <th className='px-4 py-4 font-black'>Name</th>
                <th className='px-4 py-4 font-black'>Shop</th>
                <th className='px-4 py-4 font-black'>Email</th>
                <th className='px-4 py-4 font-black'>Status</th>
                <th className='px-4 py-4 font-black'>Payment</th>
                <th className='px-4 py-4 font-black'>Action</th>
              </tr>
            </thead>

            <tbody>
              {sellers.length > 0 ? (
                sellers.map((d, i) => (
                  <tr
                    key={d._id}
                    className='border-b border-[#E6EAF2] last:border-0 transition-all duration-300 hover:bg-[#F8FAFC]'
                  >
                    <td className='px-4 py-4 font-black text-[#101828]'>
                      {i + 1}
                    </td>

                    <td className='px-4 py-4'>
                      <img
                        className='h-12 w-12 rounded-[16px] border border-[#E6EAF2] object-cover'
                        src={d.image || '/default-user.png'}
                        alt={d.name}
                      />
                    </td>

                    <td className='px-4 py-4 font-black text-[#101828]'>
                      {d.name}
                    </td>

                    <td className='px-4 py-4 font-semibold'>
                      {d.shopInfo?.shopName || 'N/A'}
                    </td>

                    <td className='px-4 py-4 font-semibold'>
                      {d.email}
                    </td>

                    <td className='px-4 py-4'>
                      <Badge value={d.status} />
                    </td>

                    <td className='px-4 py-4'>
                      <Badge value={d.payment} type='payment' />
                    </td>

                    <td className='px-4 py-4'>
                      <Link
                        to={`/admin/dashboard/seller/details/${d._id}`}
                        className='inline-flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#ECFDF3] text-[#039855] border border-[#BBF7D0] transition-all duration-300 hover:-translate-y-1 hover:bg-[#039855] hover:text-white'
                      >
                        <FaEye />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan='8'
                    className='py-10 text-center font-black text-[#98A2B3]'
                  >
                    No sellers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalSeller > parPage && (
          <div className='w-full flex justify-end mt-5'>
            <Pagination
              pageNumber={currentPage}
              setPageNumber={setCurrentPage}
              totalItem={totalSeller}
              parPage={parPage}
              showItem={4}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default SellerRequest