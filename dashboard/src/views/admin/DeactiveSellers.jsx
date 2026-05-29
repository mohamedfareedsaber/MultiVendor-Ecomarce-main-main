import React, { useEffect, useState } from 'react'
import { FaEye } from 'react-icons/fa'
import { FiSearch, FiUsers } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Pagination from '../Pagination'
import { useDispatch, useSelector } from 'react-redux'
import { get_deactive_sellers } from '../../store/Reducers/sellerReducer'

const Badge = ({ value }) => (
  <span className='inline-flex rounded-full border border-[#FECDD3] bg-[#FFF1F3] px-3 py-1 text-xs font-black capitalize text-[#E11D48]'>
    {value || 'deactive'}
  </span>
)

const DeactiveSellers = () => {
  const dispatch = useDispatch()
  const { sellers = [], totalSeller, totalSellers, loader } = useSelector(state => state.seller)

  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [parPage, setParPage] = useState(5)

  const total = totalSeller || totalSellers || 0

  useEffect(() => {
    dispatch(
      get_deactive_sellers({
        parPage,
        page: currentPage,
        searchValue
      })
    )
  }, [parPage, currentPage, searchValue, dispatch])

  return (
    <div className='px-3 md:px-7 py-6'>
      <div className='mb-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#FECDD3] bg-[#FFF1F3] px-4 py-2 text-xs font-black text-[#E11D48] mb-3'>
            <FiUsers />
            Deactive Sellers
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Deactive Sellers
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Review disabled seller accounts and reactivate them when needed.
          </p>
        </div>

        <div className='rounded-[26px] border border-[#E6EAF2] bg-white px-5 py-4 shadow-sm'>
          <p className='text-[11px] font-black uppercase tracking-wider text-[#98A2B3]'>
            Total Deactive
          </p>
          <h3 className='mt-1 text-2xl font-black text-[#101828]'>{total}</h3>
        </div>
      </div>

      <div className='w-full rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
        <div className='mb-5 grid grid-cols-1 gap-3 md:grid-cols-2'>
          <select
            value={parPage}
            onChange={e => {
              setParPage(Number(e.target.value))
              setCurrentPage(1)
            }}
            className='h-12 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-black text-[#101828] outline-none'
          >
            <option value={5}>5 rows</option>
            <option value={15}>15 rows</option>
            <option value={25}>25 rows</option>
          </select>

          <div className='flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4'>
            <FiSearch className='text-[#98A2B3]' />
            <input
              value={searchValue}
              onChange={e => {
                setSearchValue(e.target.value)
                setCurrentPage(1)
              }}
              className='w-full bg-transparent text-sm font-semibold text-[#101828] outline-none'
              type='text'
              placeholder='Search deactive seller...'
            />
          </div>
        </div>

        <div className='relative overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
          <table className='w-full text-left text-sm text-[#667085]'>
            <thead className='border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs uppercase'>
              <tr>
                <th className='px-4 py-4 font-black'>No</th>
                <th className='px-4 py-4 font-black'>Image</th>
                <th className='px-4 py-4 font-black'>Name</th>
                <th className='px-4 py-4 font-black'>Shop</th>
                <th className='px-4 py-4 font-black'>Email</th>
                <th className='px-4 py-4 font-black'>Status</th>
                <th className='px-4 py-4 font-black'>Balance</th>
                <th className='px-4 py-4 font-black'>Division</th>
                <th className='px-4 py-4 font-black'>District</th>
                <th className='px-4 py-4 font-black'>Action</th>
              </tr>
            </thead>

            <tbody>
              {loader ? (
                <tr>
                  <td colSpan='10' className='py-10 text-center font-black text-[#98A2B3]'>
                    Loading deactive sellers...
                  </td>
                </tr>
              ) : sellers.length > 0 ? (
                sellers.map((d, i) => (
                  <tr key={d._id || i} className='border-b border-[#E6EAF2] last:border-0 hover:bg-[#F8FAFC]'>
                    <td className='px-4 py-4 font-black text-[#101828]'>
                      {(currentPage - 1) * parPage + i + 1}
                    </td>
                    <td className='px-4 py-4'>
                      <img
                        className='h-12 w-12 rounded-[16px] border border-[#E6EAF2] object-cover'
                        src={d.image || '/default-user.png'}
                        alt={d.name || 'seller'}
                        onError={e => {
                          e.currentTarget.src = '/default-user.png'
                        }}
                      />
                    </td>
                    <td className='px-4 py-4 font-black text-[#101828]'>{d.name || 'N/A'}</td>
                    <td className='px-4 py-4 font-semibold'>{d.shopInfo?.shopName || 'N/A'}</td>
                    <td className='px-4 py-4 font-semibold'>{d.email || 'N/A'}</td>
                    <td className='px-4 py-4'><Badge value={d.status} /></td>
                    <td className='px-4 py-4'><Badge value={d.payment || 'inactive'} /></td>
                    <td className='px-4 py-4 font-semibold'>{d.shopInfo?.division || 'N/A'}</td>
                    <td className='px-4 py-4 font-semibold'>{d.shopInfo?.district || 'N/A'}</td>
                    <td className='px-4 py-4'>
                      <Link
                        to={`/admin/dashboard/seller/details/${d._id}`}
                        className='inline-flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#ECFDF3] text-[#039855] border border-[#BBF7D0] hover:bg-[#039855] hover:text-white'
                      >
                        <FaEye />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan='10' className='py-10 text-center font-black text-[#98A2B3]'>
                    No deactive sellers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {total > parPage && (
          <div className='w-full flex justify-end mt-5'>
            <Pagination
              pageNumber={currentPage}
              setPageNumber={setCurrentPage}
              totalItem={total}
              parPage={parPage}
              showItem={4}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default DeactiveSellers