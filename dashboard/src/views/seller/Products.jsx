import React, { useState, useEffect } from 'react'
import { FaEdit, FaEye, FaTrash, FaPrint, FaFileExcel } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { GiKnightBanner } from 'react-icons/gi'
import { FiSearch, FiFilter, FiPackage, FiX } from 'react-icons/fi'
import { useSelector, useDispatch } from 'react-redux'
import Pagination from '../Pagination'
import { get_products } from '../../store/Reducers/productReducer'
import { get_category } from '../../store/Reducers/categoryReducer'
import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'

const Products = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { products, totalProduct } = useSelector(state => state.product)
  const {
    categories,
    loader: categoryLoader,
    errorMessage: categoryError
  } = useSelector(state => state.category)

  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [parPage, setParPage] = useState(5)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [brandSearchValue, setBrandSearchValue] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const getNumericTotalStock = stock => {
    if (!stock) return 0

    if (Array.isArray(stock)) {
      return stock.reduce((total, variant) => {
        if (variant.sizes && Array.isArray(variant.sizes)) {
          return total + variant.sizes.reduce((sum, size) => sum + (parseInt(size.quantity) || 0), 0)
        }

        return total
      }, 0)
    }

    if (typeof stock === 'object') {
      return stock.quantity || 0
    }

    return parseInt(stock) || 0
  }

  const excelData = products.map((d, index) => ({
    No: index + 1,
    Name: d?.name || 'N/A',
    Category: typeof d.category === 'object' && d.category !== null ? d.category.name : d.category || 'N/A',
    Brand: typeof d.brand === 'object' && d.brand !== null ? d.brand.name : d.brand || 'N/A',
    Price: d.price,
    Discount: d.discount === 0 ? 'No Discount' : `${d.discount}%`,
    'Total Stock': getNumericTotalStock(d.stock),
    Description: d.description || 'N/A',
    'Image URL': d.images && d.images.length > 0 ? d.images[0] : 'N/A'
  }))

  const exportToExcel = () => {
    if (excelData.length === 0) {
      alert('No products available to export.')
      return
    }

    const worksheet = XLSX.utils.json_to_sheet(excelData)
    const workbook = XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Products')

    const fileName = `products_report_${new Date()
      .toLocaleDateString('en-US')
      .replace(/\//g, '-')}.xlsx`

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    })

    const data = new Blob([excelBuffer], {
      type: 'application/octet-stream'
    })

    saveAs(data, fileName)
  }

  useEffect(() => {
    dispatch(
      get_category({
        searchValue: '',
        parPage: 1000,
        page: 1
      })
    )
  }, [dispatch])

  useEffect(() => {
    dispatch(
      get_products({
        parPage: parseInt(parPage),
        page: parseInt(currentPage),
        searchValue,
        category: selectedCategory,
        brand: brandSearchValue
      })
    )
  }, [searchValue, currentPage, parPage, selectedCategory, brandSearchValue, dispatch])

  const renderStock = stock => {
    if (!stock) return <span className='text-[#98A2B3]'>No stock</span>

    if (Array.isArray(stock)) {
      const totalQuantity = getNumericTotalStock(stock)

      return (
        <div>
          <span className='font-black text-[#101828]'>Total: {totalQuantity}</span>

          <div className='mt-1 space-y-0.5 text-xs font-bold text-[#98A2B3]'>
            {stock.map((variant, index) => (
              <div key={index}>
                {variant.colorName}: {variant.sizes && Array.isArray(variant.sizes)
                  ? variant.sizes.reduce((sum, size) => sum + (parseInt(size.quantity) || 0), 0)
                  : 0}
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (typeof stock === 'object') {
      const quantity = stock.quantity || 0

      return (
        <div>
          <span className='font-black text-[#101828]'>Total: {quantity}</span>

          {stock.colorName && (
            <div className='text-xs font-bold text-[#98A2B3]'>
              {stock.colorName}: {quantity}
            </div>
          )}
        </div>
      )
    }

    return <span>{stock}</span>
  }

  const handleFilterChange = (setter, value) => {
    setter(value)
    setCurrentPage(1)
  }

  const handlePrint = () => {
    const queryParams = new URLSearchParams({
      searchValue,
      category: selectedCategory,
      brand: brandSearchValue
    }).toString()

    navigate(`/seller/dashboard/print-products?${queryParams}`)
  }

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className='mb-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 animate-[fadeUp_.5s_ease-out_both]'>
        <div>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
            <FiPackage />
            Product Inventory
          </div>

          <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
            Products Management
          </h1>

          <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
            Manage inventory, pricing, categories, stock and product reports.
          </p>
        </div>

        <div className='rounded-[26px] border border-[#E6EAF2] bg-white px-5 py-4 shadow-sm'>
          <p className='text-[11px] font-black uppercase tracking-wider text-[#98A2B3]'>
            Total Products
          </p>

          <h3 className='mt-1 text-2xl font-black text-[#101828]'>
            {totalProduct || 0}
          </h3>
        </div>
      </div>

      <div className='w-full rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6'>
          <select
            onChange={e => handleFilterChange(setParPage, parseInt(e.target.value))}
            value={parPage}
            className='h-12 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-black text-[#101828] outline-none transition-all focus:border-[#2563EB] focus:bg-white'
          >
            <option value='5'>5 rows</option>
            <option value='15'>15 rows</option>
            <option value='25'>25 rows</option>
          </select>

          <div className='xl:col-span-2 flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white'>
            <FiSearch className='text-[#98A2B3]' />

            <input
              className='w-full bg-transparent text-sm font-semibold text-[#101828] outline-none placeholder:text-[#98A2B3]'
              type='text'
              placeholder='Search products...'
              value={searchValue}
              onChange={e => handleFilterChange(setSearchValue, e.target.value)}
            />
          </div>

          <select
            onChange={e => handleFilterChange(setSelectedCategory, e.target.value)}
            value={selectedCategory}
            className='h-12 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-black text-[#101828] outline-none transition-all focus:border-[#2563EB] focus:bg-white'
            disabled={categoryLoader}
          >
            <option value=''>All Categories</option>

            {categoryLoader ? (
              <option disabled>Loading...</option>
            ) : categoryError ? (
              <option disabled>Error loading</option>
            ) : (
              Array.isArray(categories) &&
              categories.map(cat => (
                <option key={cat._id} value={cat.name}>
                  {cat.name}
                </option>
              ))
            )}
          </select>

          <div className='flex h-12 items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white'>
            <FiFilter className='text-[#98A2B3]' />

            <input
              className='w-full bg-transparent text-sm font-semibold text-[#101828] outline-none placeholder:text-[#98A2B3]'
              type='text'
              placeholder='Brand'
              value={brandSearchValue}
              onChange={e => handleFilterChange(setBrandSearchValue, e.target.value)}
            />
          </div>

          <div className='flex gap-3 md:col-span-2 xl:col-span-6'>
            <button
              onClick={handlePrint}
              className='inline-flex h-12 items-center justify-center gap-2 rounded-[18px] bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-5 text-sm font-black text-white shadow-[0_18px_45px_rgba(124,58,237,0.25)] transition-all hover:-translate-y-1'
            >
              <FaPrint />
              Print Filtered
            </button>

            <button
              onClick={exportToExcel}
              className='inline-flex h-12 items-center justify-center gap-2 rounded-[18px] bg-gradient-to-r from-[#039855] to-[#14B8A6] px-5 text-sm font-black text-white shadow-[0_18px_45px_rgba(3,152,85,0.25)] transition-all hover:-translate-y-1'
            >
              <FaFileExcel />
              Export Excel
            </button>
          </div>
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
              {products.length > 0 ? (
                products.map((d, i) => (
                  <tr
                    key={d._id || i}
                    className='border-b border-[#E6EAF2] last:border-0 transition-all duration-300 hover:bg-[#F8FAFC]'
                  >
                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      {(currentPage - 1) * parPage + i + 1}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      {d.images && d.images.length > 0 ? (
                        <img
                          className='h-14 w-14 rounded-[18px] border-2 border-white object-cover shadow-sm'
                          src={d.images[0]}
                          alt={d.name}
                        />
                      ) : (
                        <span className='text-[#98A2B3]'>No image</span>
                      )}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      {d?.name?.length > 22 ? `${d.name.slice(0, 22)}...` : d.name}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <span className='inline-flex rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-black text-[#2563EB]'>
                        {typeof d.category === 'object' ? d.category.name : d.category}
                      </span>
                    </td>

                    <td className='whitespace-nowrap px-4 py-4 font-bold'>
                      {typeof d.brand === 'object' ? d.brand.name : d.brand}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4 font-black text-[#101828]'>
                      ${d.price}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      {d.discount === 0 ? (
                        <span className='inline-flex rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-xs font-black text-[#98A2B3]'>
                          No discount
                        </span>
                      ) : (
                        <span className='inline-flex rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#F97316]'>
                          {d.discount}%
                        </span>
                      )}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      {renderStock(d.stock)}
                    </td>

                    <td className='whitespace-nowrap px-4 py-4'>
                      <div className='flex items-center gap-3'>
                        <Link
                          to={`/seller/dashboard/edit-product/${d._id}`}
                          className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#FFF7ED] text-[#F97316] border border-[#FED7AA] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F97316] hover:text-white'
                        >
                          <FaEdit />
                        </Link>

                        <button
                          className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#ECFDF3] text-[#039855] border border-[#BBF7D0] transition-all duration-300 hover:-translate-y-1 hover:bg-[#039855] hover:text-white'
                          onClick={() => {
                            setSelectedProduct(d)
                            setShowModal(true)
                          }}
                        >
                          <FaEye />
                        </button>

                        <button className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#FFF1F3] text-[#E11D48] border border-[#FECDD3] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E11D48] hover:text-white'>
                          <FaTrash />
                        </button>

                        <Link
                          to={`/seller/dashboard/add-banner/${d._id}`}
                          className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#EFF6FF] text-[#2563EB] border border-[#DBEAFE] transition-all duration-300 hover:-translate-y-1 hover:bg-[#2563EB] hover:text-white'
                        >
                          <GiKnightBanner />
                        </Link>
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
                    No products found matching your criteria.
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

      {showModal && selectedProduct && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-[#101828]/60 p-4 backdrop-blur-sm'>
          <div className='relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[34px] border border-white bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,0.18)]'>
            <button
              className='absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#F8FAFC] text-[#667085] hover:bg-[#FFF1F3] hover:text-[#E11D48]'
              onClick={() => setShowModal(false)}
            >
              <FiX />
            </button>

            <h2 className='pr-12 text-3xl font-black text-[#101828]'>
              {selectedProduct.name}
            </h2>

            <p className='mt-2 text-sm font-semibold text-[#667085]'>
              Product details, images, stock and pricing overview.
            </p>

            <div className='mt-6 grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div className='rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'>
                <p className='text-xs font-black uppercase text-[#98A2B3]'>Category</p>
                <p className='mt-2 font-black text-[#101828]'>
                  {typeof selectedProduct.category === 'object'
                    ? selectedProduct.category.name
                    : selectedProduct.category}
                </p>
              </div>

              <div className='rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'>
                <p className='text-xs font-black uppercase text-[#98A2B3]'>Brand</p>
                <p className='mt-2 font-black text-[#101828]'>
                  {typeof selectedProduct.brand === 'object'
                    ? selectedProduct.brand.name
                    : selectedProduct.brand}
                </p>
              </div>

              <div className='rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'>
                <p className='text-xs font-black uppercase text-[#98A2B3]'>Price</p>
                <p className='mt-2 font-black text-[#101828]'>
                  ${selectedProduct.price}
                </p>
              </div>

              <div className='rounded-[24px] border border-[#FED7AA] bg-[#FFF7ED] p-4'>
                <p className='text-xs font-black uppercase text-[#F97316]'>Discount</p>
                <p className='mt-2 font-black text-[#101828]'>
                  {selectedProduct.discount === 0
                    ? 'No discount'
                    : `${selectedProduct.discount}%`}
                </p>
              </div>
            </div>

            <div className='mt-5 rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'>
              <p className='text-xs font-black uppercase text-[#98A2B3]'>
                Description
              </p>

              <div
                className='mt-2 text-sm font-semibold leading-7 text-[#667085]'
                dangerouslySetInnerHTML={{
                  __html: selectedProduct.description || 'N/A'
                }}
              />
            </div>

            <div className='mt-5 rounded-[24px] border border-[#E6EAF2] bg-white p-4'>
              <p className='mb-3 text-xs font-black uppercase text-[#98A2B3]'>
                Stock
              </p>

              {selectedProduct.stock && Array.isArray(selectedProduct.stock) ? (
                <div className='space-y-3'>
                  {selectedProduct.stock.map((variant, idx) => (
                    <div
                      key={idx}
                      className='rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'
                    >
                      <div className='mb-3 flex items-center gap-2 font-black text-[#101828]'>
                        <span
                          className='inline-block h-5 w-5 rounded-full border border-[#CBD5E1]'
                          style={{ backgroundColor: variant.color }}
                        />
                        {variant.colorName}
                      </div>

                      <div className='space-y-2'>
                        {variant.sizes && Array.isArray(variant.sizes) ? (
                          variant.sizes.map((size, sizeIdx) => (
                            <div
                              key={sizeIdx}
                              className='flex justify-between rounded-[16px] bg-white px-4 py-2 text-sm font-bold'
                            >
                              <span>Size: {size.size}</span>
                              <span>Quantity: {size.quantity}</span>
                            </div>
                          ))
                        ) : (
                          <div className='text-[#98A2B3]'>No size data</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className='font-bold text-[#98A2B3]'>
                  No stock information
                </div>
              )}
            </div>

            <div className='mt-5'>
              <p className='mb-3 text-xs font-black uppercase text-[#98A2B3]'>
                Images
              </p>

              <div className='grid grid-cols-2 gap-3 md:grid-cols-4'>
                {selectedProduct.images && selectedProduct.images.length > 0 ? (
                  selectedProduct.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt='product'
                      className='h-28 w-full rounded-[20px] border border-[#E6EAF2] object-cover shadow-sm'
                    />
                  ))
                ) : (
                  <div className='font-bold text-[#98A2B3]'>
                    No images available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Products