import React, { useEffect, useState } from 'react'
import { FaEdit, FaEye, FaTrash } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { FiPercent, FiTag } from 'react-icons/fi'
import Pagination from '../Pagination'
import Search from '../components/Search'
import { useDispatch, useSelector } from 'react-redux'
import { get_discount_products } from '../../store/Reducers/productReducer'

const DiscountProducts = () => {
  const dispatch = useDispatch()

  const { products, totalProduct } = useSelector(state => state.product)

  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [parPage, setParPage] = useState(5)

  useEffect(() => {
    dispatch(
      get_discount_products({
        parPage: parseInt(parPage),
        page: parseInt(currentPage),
        searchValue
      })
    )
  }, [dispatch, parPage, currentPage, searchValue])

  const getTotalStock = stock => {
    if (!Array.isArray(stock)) return 0

    return stock.reduce((total, variant) => {
      const sizes = Array.isArray(variant.sizes) ? variant.sizes : []

      return total + sizes.reduce((sum, item) => {
        return sum + (parseInt(item.quantity) || 0)
      }, 0)
    }, 0)
  }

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
          <div className='inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-4 py-2 text-xs font-black text-[#F97316] mb-3'>
            <FiPercent />
            Product Offers
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Discount Products
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Manage products that currently have active discounts.
          </p>
        </div>

        <div className='rounded-[26px] border border-[#E6EAF2] bg-white px-5 py-4 shadow-sm'>
          <p className='text-[11px] font-black uppercase tracking-wider text-[#98A2B3]'>
            Total Offers
          </p>
          <h3 className='mt-1 text-2xl font-black text-[#101828]'>
            {totalProduct || 0}
          </h3>
        </div>
      </div>

      <div className='w-full rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='mb-5'>
          <Search
            setParPage={setParPage}
            setSearchValue={setSearchValue}
            searchValue={searchValue}
          />
        </div>

        <div className='relative overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
          <table className='w-full text-left text-sm text-[#667085]'>
            <thead className='border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs uppercase text-[#667085]'>
              <tr>
                <th className='px-4 py-4 font-black'>No</th>
                <th className='px-4 py-4 font-black'>Image</th>
                <th className='px-4 py-4 font-black'>Name</th>
                <th className='px-4 py-4 font-black'>Category</th>
                <th className='px-4 py-4 font-black'>Brand</th>
                <th className='px-4 py-4 font-black'>Price</th>
                <th className='px-4 py-4 font-black'>Discount</th>
                <th className='px-4 py-4 font-black'>Stock</th>
                <th className='px-4 py-4 font-black'>Action</th>
              </tr>
            </thead>

            <tbody>
              {products && products.length > 0 ? (
                products.map((d, i) => (
                  <tr
                    key={d._id}
                    className='border-b border-[#E6EAF2] last:border-0 transition-all duration-300 hover:bg-[#F8FAFC]'
                  >
                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      {(currentPage - 1) * parPage + i + 1}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <div className='h-14 w-14 overflow-hidden rounded-[18px] border-2 border-white bg-[#F8FAFC] shadow-sm'>
                        <img
                          className='h-full w-full object-cover'
                          src={d.images?.[0]}
                          alt={d.name}
                        />
                      </div>
                    </td>

                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      {d.name?.length > 28 ? d.name.slice(0, 28) + '...' : d.name}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <span className='inline-flex rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-black text-[#2563EB]'>
                        {d.category}
                      </span>
                    </td>

                    <td className='whitespace-nowrap px-4 py-4 font-bold'>
                      {d.brand}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      ${d.price}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <span className='inline-flex items-center gap-1 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#F97316]'>
                        <FiTag />
                        {d.discount}%
                      </span>
                    </td>

                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      {getTotalStock(d.stock)}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <div className='flex items-center gap-3'>
                        <Link
                          to={`/seller/dashboard/edit-product/${d._id}`}
                          className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#FFF7ED] text-[#F97316] border border-[#FED7AA] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F97316] hover:text-white hover:shadow-[0_14px_30px_rgba(249,115,22,0.25)]'
                        >
                          <FaEdit />
                        </Link>

                        <Link
                          to={`/seller/dashboard/product/details/${d._id}`}
                          className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#ECFDF3] text-[#039855] border border-[#BBF7D0] transition-all duration-300 hover:-translate-y-1 hover:bg-[#039855] hover:text-white hover:shadow-[0_14px_30px_rgba(3,152,85,0.25)]'
                        >
                          <FaEye />
                        </Link>

                        <button className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#FFF1F3] text-[#E11D48] border border-[#FECDD3] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E11D48] hover:text-white hover:shadow-[0_14px_30px_rgba(225,29,72,0.25)]'>
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan='9'
                    className='py-10 text-center font-black text-[#98A2B3]'
                  >
                    No discount products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalProduct > parPage && (
          <div className='w-full flex justify-end mt-5'>
            <Pagination
              pageNumber={currentPage}
              setPageNumber={setCurrentPage}
              totalItem={totalProduct}
              parPage={parPage}
              showItem={4}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default DiscountProducts