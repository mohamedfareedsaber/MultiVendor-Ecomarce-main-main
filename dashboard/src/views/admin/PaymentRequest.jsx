import React, { forwardRef, useEffect, useState } from 'react'
import { FixedSizeList as List } from 'react-window'
import toast from 'react-hot-toast'
import moment from 'moment'
import { FiDollarSign, FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi'
import { useSelector, useDispatch } from 'react-redux'
import {
  get_payment_request,
  confirm_payment_request,
  reject_payment_request,
  messageClear
} from '../../store/Reducers/PaymentReducer'

const outerElementType = forwardRef((props, ref) => (
  <div ref={ref} {...props} />
))

const formatMoney = value => Number(value || 0).toFixed(2)

const PaymentRequest = () => {
  const dispatch = useDispatch()

  const { successMessage, errorMessage, loader, pendingWithdrows = [] } =
    useSelector(state => state.payment)

  const [paymentId, setPaymentId] = useState('')

  useEffect(() => {
    dispatch(get_payment_request())
  }, [dispatch])

  const confirm_request = id => {
    setPaymentId(id)
    dispatch(confirm_payment_request(id))
  }

  const reject_request = id => {
    setPaymentId(id)
    dispatch(
      reject_payment_request({
        paymentId: id,
        note: 'Rejected by admin'
      })
    )
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
      dispatch(get_payment_request())
    }

    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }
  }, [errorMessage, successMessage, dispatch])

  const Row = ({ index, style }) => {
    const item = pendingWithdrows[index]
    const sellerName =
      item?.sellerId?.shopName ||
      item?.sellerId?.name ||
      item?.sellerId?.email ||
      'Seller'

    return (
      <div
        style={style}
        className='grid grid-cols-[70px_1fr_1fr_1fr_1.2fr_230px] items-center border-b border-[#E6EAF2] px-4 text-sm font-semibold text-[#667085] transition-all hover:bg-[#F8FAFC]'
      >
        <div className='py-3 font-black text-[#101828]'>#{index + 1}</div>

        <div className='py-3 font-black text-[#101828]'>
          {sellerName}
        </div>

        <div className='py-3 font-black text-[#101828]'>
          ${formatMoney(item?.amount)}
        </div>

        <div className='py-3'>
          <span className='inline-flex items-center gap-1 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#F97316] capitalize'>
            <FiClock />
            {item?.status || 'pending'}
          </span>
        </div>

        <div className='py-3'>
          {item?.createdAt ? moment(item.createdAt).format('LL') : 'N/A'}
        </div>

        <div className='flex gap-2 py-3'>
          <button
            disabled={loader}
            onClick={() => confirm_request(item?._id)}
            className='inline-flex items-center gap-2 rounded-[16px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-4 py-2 text-xs font-black text-white shadow-[0_14px_30px_rgba(37,99,235,0.22)] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60'
          >
            <FiCheckCircle />
            {loader && paymentId === item?._id ? 'Loading...' : 'Confirm'}
          </button>

          <button
            disabled={loader}
            onClick={() => reject_request(item?._id)}
            className='inline-flex items-center gap-2 rounded-[16px] bg-[#FFF1F3] px-4 py-2 text-xs font-black text-[#E11D48] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60'
          >
            <FiXCircle />
            Reject
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>
        {`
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
        `}
      </style>

      <div className='mb-7 animate-[fadeUp_.5s_ease-out_both]'>
        <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
          <FiDollarSign />
          Seller Withdrawals
        </div>

        <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
          Withdrawal Requests
        </h1>

        <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
          Review and confirm manual seller withdrawal requests.
        </p>
      </div>

      <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='mb-5 flex items-center justify-between'>
          <div>
            <h2 className='text-2xl font-black text-[#101828]'>
              Pending Requests
            </h2>
            <p className='mt-1 text-sm font-semibold text-[#667085]'>
              {pendingWithdrows.length || 0} requests waiting confirmation.
            </p>
          </div>

          <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#ECFDF3] text-[#039855]'>
            <FiDollarSign />
          </div>
        </div>

        <div className='overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
          <div className='min-w-[980px]'>
            <div className='grid grid-cols-[70px_1fr_1fr_1fr_1.2fr_230px] border-b border-[#E6EAF2] bg-[#F8FAFC] px-4 text-xs font-black uppercase text-[#667085]'>
              <div className='py-4'>No</div>
              <div className='py-4'>Seller</div>
              <div className='py-4'>Amount</div>
              <div className='py-4'>Status</div>
              <div className='py-4'>Date</div>
              <div className='py-4'>Action</div>
            </div>

            {pendingWithdrows.length > 0 ? (
              <List
                style={{ minWidth: '980px', overflowX: 'hidden' }}
                className='List'
                height={360}
                itemCount={pendingWithdrows.length}
                itemSize={64}
                outerElementType={outerElementType}
              >
                {Row}
              </List>
            ) : (
              <div className='py-10 text-center font-black text-[#98A2B3]'>
                No pending withdrawal requests.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentRequest