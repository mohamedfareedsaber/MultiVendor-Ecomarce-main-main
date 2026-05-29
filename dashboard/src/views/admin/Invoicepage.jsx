import React, { useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { get_admin_order } from '../../store/Reducers/OrderReducer'

const InvoicePage = () => {
  const { orderId } = useParams()
  const location = useLocation()
  const dispatch = useDispatch()
  const { order: fetchedOrder } = useSelector(state => state.order)

  const order = location.state?.orderData || fetchedOrder

  useEffect(() => {
    if (!order && orderId) {
      dispatch(get_admin_order(orderId))
    }
  }, [order, orderId, dispatch])

  useEffect(() => {
    if (order) {
      const printTimeout = setTimeout(() => {
        window.print()
      }, 500)

      return () => clearTimeout(printTimeout)
    }
  }, [order])

  if (!order) {
    return (
      <div className='min-h-screen bg-[#F4F7FB] p-10 text-center font-black text-[#667085]'>
        Loading invoice data...
      </div>
    )
  }

  const subTotal = order.products.reduce((sum, item) => {
    const productPrice = item.productId?.price || 0
    return sum + productPrice * item.quantity
  }, 0)

  const discount = order.discount || 0
  const tax = order.tax || 0
  const totalAmount = subTotal - discount + tax

  return (
    <div className='min-h-screen bg-[#F4F7FB] p-5 font-sans text-[#101828] print:bg-white print:p-0'>
      <style>
        {`
          @media print {
            body {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            .invoice-page {
              box-shadow: none !important;
              border-radius: 0 !important;
              width: 210mm !important;
              min-height: 297mm !important;
            }
          }
        `}
      </style>

      <div
        className='invoice-page mx-auto overflow-hidden rounded-[28px] bg-white shadow-[0_28px_90px_rgba(15,23,42,0.12)]'
        style={{
          width: '210mm',
          minHeight: '297mm',
          padding: '24mm',
          boxSizing: 'border-box'
        }}
      >
        <div className='mb-10 flex items-start justify-between border-b border-[#E6EAF2] pb-8'>
          <div>
            <div className='mb-5 flex items-center gap-4'>
              <div className='flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#2563EB] to-[#14B8A6] text-2xl font-black text-white shadow-lg'>
                E
              </div>

              <div>
                <h1 className='text-5xl font-black tracking-tight text-[#101828]'>
                  INVOICE
                </h1>
                <p className='mt-1 text-sm font-bold text-[#667085]'>
                  Invoice # {order.invoiceNumber || order._id || 'N/A'}
                </p>
              </div>
            </div>

            <div className='inline-flex rounded-full bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB]'>
              Ecommerce Order Invoice
            </div>
          </div>

          <div className='text-right'>
            <h2 className='text-2xl font-black text-[#101828]'>
              MarketHub Store
            </h2>
            <p className='mt-2 text-sm font-semibold leading-6 text-[#667085]'>
              582 Grand Drive
              <br />
              Lithonia, GA 30038
              <br />
              support@markethub.com
              <br />
              +1 123 456 7890
            </p>
          </div>
        </div>

        <div className='mb-10 grid grid-cols-3 gap-5'>
          <div className='rounded-[22px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
            <p className='mb-3 text-xs font-black uppercase tracking-wider text-[#98A2B3]'>
              Bill To
            </p>
            <p className='mb-2 font-black text-[#101828]'>
              {order.shippingInfo?.name || 'N/A'}
            </p>
            <p className='text-sm font-semibold leading-6 text-[#667085]'>
              {order.shippingInfo?.address || 'N/A'}
              <br />
              {`${order.shippingInfo?.city || 'N/A'}, ${order.shippingInfo?.province || 'N/A'} ${order.shippingInfo?.postcode || ''}`}
              <br />
              {order.shippingInfo?.phone || 'N/A'}
            </p>
          </div>

          <div className='rounded-[22px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
            <p className='mb-3 text-xs font-black uppercase tracking-wider text-[#98A2B3]'>
              Ship To
            </p>
            <p className='mb-2 font-black text-[#101828]'>
              {order.shippingInfo?.name || 'N/A'}
            </p>
            <p className='text-sm font-semibold leading-6 text-[#667085]'>
              {order.shippingInfo?.address || 'N/A'}
              <br />
              {`${order.shippingInfo?.city || 'N/A'}, ${order.shippingInfo?.province || 'N/A'} ${order.shippingInfo?.postcode || ''}`}
              <br />
              {order.shippingInfo?.phone || 'N/A'}
            </p>
          </div>

          <div className='rounded-[22px] border border-[#DBEAFE] bg-[#EFF6FF] p-5 text-right'>
            <p className='mb-3 text-xs font-black uppercase tracking-wider text-[#2563EB]'>
              Invoice Details
            </p>

            <p className='mb-2 text-sm font-semibold text-[#667085]'>
              Invoice Date:{' '}
              <span className='font-black text-[#101828]'>
                {order.date
                  ? new Date(order.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })
                  : 'N/A'}
              </span>
            </p>

            <p className='mb-2 text-sm font-semibold text-[#667085]'>
              Due Date:{' '}
              <span className='font-black text-[#101828]'>
                {order.date
                  ? new Date(order.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })
                  : 'N/A'}
              </span>
            </p>

            <p className='text-sm font-semibold text-[#667085]'>
              Payment:{' '}
              <span
                className={`font-black capitalize ${
                  order.payment_status === 'paid'
                    ? 'text-[#039855]'
                    : 'text-[#E11D48]'
                }`}
              >
                {order.payment_status || 'N/A'}
              </span>
            </p>
          </div>
        </div>

        <div className='mb-10 overflow-hidden rounded-[24px] border border-[#E6EAF2]'>
          <table className='w-full text-left'>
            <thead className='bg-[#101828] text-white'>
              <tr>
                <th className='px-4 py-4 text-xs font-black uppercase'>Product</th>
                <th className='px-4 py-4 text-xs font-black uppercase'>Qty</th>
                <th className='px-4 py-4 text-xs font-black uppercase'>Unit Price</th>
                <th className='px-4 py-4 text-right text-xs font-black uppercase'>Amount</th>
              </tr>
            </thead>

            <tbody>
              {order.products.map((item, index) => {
                const product = item.productId

                return (
                  <tr
                    key={item._id || index}
                    className='border-b border-[#E6EAF2] last:border-0 even:bg-[#F8FAFC]'
                  >
                    <td className='px-4 py-4 text-sm font-black text-[#101828]'>
                      {product?.name || 'N/A'}
                    </td>
                    <td className='px-4 py-4 text-sm font-semibold text-[#667085]'>
                      {item.quantity}
                    </td>
                    <td className='px-4 py-4 text-sm font-semibold text-[#667085]'>
                      ${product?.price?.toFixed(2) || '0.00'}
                    </td>
                    <td className='px-4 py-4 text-right text-sm font-black text-[#101828]'>
                      ${(item.quantity * (product?.price || 0)).toFixed(2)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className='mb-10 ml-auto w-[320px] rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
          <div className='flex justify-between py-2 text-sm font-semibold text-[#667085]'>
            <span>Sub Total</span>
            <span className='font-black text-[#101828]'>
              ${subTotal.toFixed(2)}
            </span>
          </div>

          <div className='flex justify-between py-2 text-sm font-semibold text-[#667085]'>
            <span>Discount</span>
            <span className='font-black text-[#E11D48]'>
              -${discount.toFixed(2)}
            </span>
          </div>

          <div className='flex justify-between py-2 text-sm font-semibold text-[#667085]'>
            <span>Tax</span>
            <span className='font-black text-[#101828]'>
              ${tax.toFixed(2)}
            </span>
          </div>

          <div className='mt-4 flex justify-between rounded-[18px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-4 py-4 text-white'>
            <span className='text-base font-black'>Total Amount</span>
            <span className='text-base font-black'>
              ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        <div className='mb-10 rounded-[24px] border-l-4 border-[#F97316] bg-[#FFF7ED] p-5'>
          <p className='mb-1 font-black text-[#9A3412]'>Note:</p>
          <p className='text-sm font-semibold leading-6 text-[#C2410C]'>
            Thank you for your business. Please keep this invoice for your records.
            For any inquiries, contact our support team.
          </p>
        </div>

        <div className='border-t border-[#E6EAF2] pt-7 text-center'>
          <p className='text-xs font-semibold leading-6 text-[#667085]'>
            Terms & Conditions: Payments are processed according to the store payment policy.
          </p>
          <p className='mt-2 text-xs font-black text-[#101828]'>
            © {new Date().getFullYear()} MarketHub Store. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default InvoicePage