import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { get_products } from '../../store/Reducers/productReducer'
import logo from '../../assets/FBB.jpeg'

const PrintProducts = () => {
  const dispatch = useDispatch()
  const location = useLocation()
  const { products, loader } = useSelector(state => state.product)

  const renderStock = stock => {
    if (!stock) return 0

    if (Array.isArray(stock)) {
      return stock.reduce((total, variant) => {
        if (variant.sizes && Array.isArray(variant.sizes)) {
          return total + variant.sizes.reduce((sum, size) => sum + (parseInt(size.quantity) || 0), 0)
        }
        return total
      }, 0)
    }

    if (typeof stock === 'object') return stock.quantity || 0
    return Number(stock) || 0
  }

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search)

    dispatch(get_products({
      parPage: 9999,
      page: 1,
      searchValue: queryParams.get('searchValue') || '',
      category: queryParams.get('category') || '',
      brand: queryParams.get('brand') || ''
    }))
  }, [dispatch, location.search])

  useEffect(() => {
    if (!loader && products.length > 0) {
      const printTimeout = setTimeout(() => {
        window.print()
      }, 500)

      return () => clearTimeout(printTimeout)
    }
  }, [loader, products])

  if (loader) {
    return (
      <div className='min-h-screen flex items-center justify-center font-black text-[#667085]'>
        Loading invoice...
      </div>
    )
  }

  const totalProducts = products.length
  const totalStock = products.reduce((sum, p) => sum + renderStock(p.stock), 0)
  const totalValue = products.reduce((sum, p) => sum + ((Number(p.price) || 0) * renderStock(p.stock)), 0)
  const totalDiscountValue = products.reduce((sum, p) => {
    const price = Number(p.price) || 0
    const stock = renderStock(p.stock)
    const discount = Number(p.discount) || 0
    return sum + ((price * discount) / 100) * stock
  }, 0)

  const netValue = totalValue - totalDiscountValue
  const queryParams = new URLSearchParams(location.search)

  return (
    <div className='print-wrapper min-h-screen bg-[#E5E7EB] p-6 font-sans text-[#101828]'>
    <style>{`
  @page {
    size: A4;
    margin: 0;
  }

  @media print {
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      width: 210mm !important;
      height: 297mm !important;
      overflow: hidden !important;
      background: white !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body * {
      visibility: hidden !important;
    }

    .print-page, .print-page * {
      visibility: visible !important;
    }

    .print-page {
      position: absolute !important;
      left: 0 !important;
      top: 0 !important;
      width: 210mm !important;
      height: 297mm !important;
      min-height: 297mm !important;
      max-height: 297mm !important;
      overflow: hidden !important;
      box-shadow: none !important;
      border-radius: 0 !important;
      margin: 0 !important;
      transform: scale(0.92);
      transform-origin: top left;
    }

    .print-table {
      font-size: 10px !important;
    }

    .print-table th {
      padding: 7px 8px !important;
    }

    .print-table td {
      padding: 6px 8px !important;
    }

    .print-compact {
      margin-top: 14px !important;
    }

    .print-summary {
      padding: 12px !important;
    }
  }
`}</style>
      <div
        className='print-page mx-auto bg-white shadow-[0_28px_90px_rgba(15,23,42,0.18)]'
        style={{
          width: '210mm',
          minHeight: '297mm',
          padding: '20mm',
          boxSizing: 'border-box'
        }}
      >
        <div className='flex items-start justify-between border-b-4 border-[#101828] pb-7'>
          <div className='flex items-center gap-4'>
            <div className='h-20 w-20 overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white p-2 shadow-sm'>
              <img src={logo} alt='Logo' className='h-full w-full object-contain' />
            </div>

            <div>
              <h1 className='text-5xl font-black tracking-tight text-[#101828]'>
                INVOICE
              </h1>
              <p className='mt-1 text-sm font-bold text-[#667085]'>
                Product Inventory Statement
              </p>
            </div>
          </div>

          <div className='text-right'>
            <h2 className='text-2xl font-black text-[#101828]'>
              Falcon Bold
            </h2>
            <p className='mt-2 text-sm font-semibold leading-6 text-[#667085]'>
              Ecommerce Marketplace
              <br />
              Report Date: {new Date().toLocaleDateString('en-US')}
              <br />
              Invoice No: PR-{Date.now().toString().slice(-6)}
            </p>
          </div>
        </div>

        <div className='mt-8 grid grid-cols-3 gap-4'>
          <div className='rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'>
            <p className='text-xs font-black uppercase tracking-wider text-[#98A2B3]'>Search</p>
            <p className='mt-2 text-sm font-black text-[#101828]'>{queryParams.get('searchValue') || 'None'}</p>
          </div>

          <div className='rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'>
            <p className='text-xs font-black uppercase tracking-wider text-[#98A2B3]'>Category</p>
            <p className='mt-2 text-sm font-black text-[#101828]'>{queryParams.get('category') || 'All'}</p>
          </div>

          <div className='rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] p-4'>
            <p className='text-xs font-black uppercase tracking-wider text-[#98A2B3]'>Brand</p>
            <p className='mt-2 text-sm font-black text-[#101828]'>{queryParams.get('brand') || 'All'}</p>
          </div>
        </div>

        <div className='mt-7 grid grid-cols-4 gap-4'>
          <div className='rounded-[20px] bg-[#101828] p-4 text-white'>
            <p className='text-xs font-black uppercase text-white/60'>Products</p>
            <h3 className='mt-2 text-2xl font-black'>{totalProducts}</h3>
          </div>

          <div className='rounded-[20px] bg-[#EFF6FF] p-4'>
            <p className='text-xs font-black uppercase text-[#2563EB]'>Total Stock</p>
            <h3 className='mt-2 text-2xl font-black text-[#101828]'>{totalStock}</h3>
          </div>

          <div className='rounded-[20px] bg-[#FFF7ED] p-4'>
            <p className='text-xs font-black uppercase text-[#F97316]'>Discount</p>
            <h3 className='mt-2 text-2xl font-black text-[#101828]'>${totalDiscountValue.toFixed(2)}</h3>
          </div>

          <div className='rounded-[20px] bg-[#ECFDF3] p-4'>
            <p className='text-xs font-black uppercase text-[#039855]'>Net Value</p>
            <h3 className='mt-2 text-2xl font-black text-[#101828]'>${netValue.toFixed(2)}</h3>
          </div>
        </div>

        <div className='mt-8 overflow-hidden rounded-[22px] border border-[#E6EAF2]'>
          <table className='w-full text-left text-sm'>
            <thead className='bg-[#101828] text-white'>
              <tr>
                <th className='px-4 py-4 text-xs font-black uppercase'>#</th>
                <th className='px-4 py-4 text-xs font-black uppercase'>Product</th>
                <th className='px-4 py-4 text-xs font-black uppercase'>Category</th>
                <th className='px-4 py-4 text-xs font-black uppercase'>Brand</th>
                <th className='px-4 py-4 text-right text-xs font-black uppercase'>Price</th>
                <th className='px-4 py-4 text-right text-xs font-black uppercase'>Disc.</th>
                <th className='px-4 py-4 text-right text-xs font-black uppercase'>Stock</th>
                <th className='px-4 py-4 text-right text-xs font-black uppercase'>Value</th>
              </tr>
            </thead>

            <tbody>
              {products.length > 0 ? (
                products.map((p, i) => {
                  const stock = renderStock(p.stock)
                  const price = Number(p.price) || 0
                  const discount = Number(p.discount) || 0
                  const value = price * stock - ((price * discount) / 100) * stock

                  return (
                    <tr key={p._id || i} className='border-b border-[#E6EAF2] last:border-0 even:bg-[#F8FAFC]'>
                      <td className='px-4 py-3 font-black text-[#101828]'>{i + 1}</td>
                      <td className='px-4 py-3 font-black text-[#101828]'>{p.name || 'N/A'}</td>
                      <td className='px-4 py-3 font-semibold text-[#667085]'>{p.category || 'N/A'}</td>
                      <td className='px-4 py-3 font-semibold text-[#667085]'>{p.brand || 'N/A'}</td>
                      <td className='px-4 py-3 text-right font-black text-[#101828]'>${price.toFixed(2)}</td>
                      <td className='px-4 py-3 text-right font-semibold text-[#667085]'>{discount ? `${discount}%` : 'No'}</td>
                      <td className='px-4 py-3 text-right font-black text-[#101828]'>{stock}</td>
                      <td className='px-4 py-3 text-right font-black text-[#101828]'>${value.toFixed(2)}</td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan='8' className='py-10 text-center font-black text-[#98A2B3]'>
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className='mt-8 ml-auto w-[330px] rounded-[22px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
          <div className='flex justify-between py-2 text-sm font-semibold text-[#667085]'>
            <span>Gross Value</span>
            <span className='font-black text-[#101828]'>${totalValue.toFixed(2)}</span>
          </div>

          <div className='flex justify-between py-2 text-sm font-semibold text-[#667085]'>
            <span>Total Discount</span>
            <span className='font-black text-[#E11D48]'>-${totalDiscountValue.toFixed(2)}</span>
          </div>

          <div className='mt-4 flex justify-between rounded-[18px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-4 py-4 text-white'>
            <span className='font-black'>Net Total</span>
            <span className='font-black'>${netValue.toFixed(2)}</span>
          </div>
        </div>

        <div className='mt-10 rounded-[22px] border-l-4 border-[#F97316] bg-[#FFF7ED] p-5'>
          <p className='font-black text-[#9A3412]'>Note:</p>
          <p className='mt-1 text-sm font-semibold leading-6 text-[#C2410C]'>
            This invoice-style report includes only the filtered products shown in the seller dashboard.
          </p>
        </div>

        <div className='mt-12 flex items-end justify-between border-t border-[#E6EAF2] pt-7'>
          <p className='text-xs font-semibold text-[#667085]'>
            © {new Date().getFullYear()} Falcon Bold. All rights reserved.
          </p>

          <div className='text-right'>
            <div className='mb-2 h-[1px] w-[180px] bg-[#101828]' />
            <p className='text-xs font-black text-[#101828]'>
              Authorized Signature
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrintProducts