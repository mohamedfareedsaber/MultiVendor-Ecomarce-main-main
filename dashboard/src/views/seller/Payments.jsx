import React, { forwardRef, useEffect, useState } from 'react'
import { BsCurrencyDollar } from 'react-icons/bs'
import { FiSend, FiClock, FiCheckCircle, FiDollarSign } from 'react-icons/fi'
import toast from 'react-hot-toast'
import moment from 'moment'
import { FixedSizeList as List } from 'react-window'
import { useSelector, useDispatch } from 'react-redux'
import {
  get_seller_payemt_details,
  send_withdrowal_request,
  messageClear
} from '../../store/Reducers/PaymentReducer'

const outerElementType = forwardRef((props, ref) => (
  <div ref={ref} {...props} />
))

const formatMoney = value => Number(value || 0).toFixed(2)

const StatCard = ({ title, value, iconBg, iconColor, glow }) => (
  <div className='group relative overflow-hidden rounded-[30px] border border-white bg-white/90 p-6 shadow-[0_24px_75px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1'>
    <div className={`absolute -right-12 -top-12 h-32 w-32 ${glow} blur-[45px] rounded-full`} />

    <div className='relative flex items-center justify-between gap-4'>
      <div>
        <p className='text-sm font-black text-[#667085]'>{title}</p>
        <h2 className='mt-2 text-3xl font-black text-[#101828]'>
          ${formatMoney(value)}
        </h2>
      </div>

      <div className={`flex h-14 w-14 items-center justify-center rounded-[22px] ${iconBg} text-2xl`}>
        <BsCurrencyDollar className={iconColor} />
      </div>
    </div>
  </div>
)

const PaymentRow = ({ item, index, style, type }) => (
  <div
    style={style}
    className='grid grid-cols-[70px_1fr_1fr_1.2fr] items-center border-b border-[#E6EAF2] px-4 text-sm font-semibold text-[#667085] transition-all hover:bg-[#F8FAFC]'
  >
    <div className='py-3 font-black text-[#101828]'>#{index + 1}</div>

    <div className='py-3 font-black text-[#101828]'>
      ${formatMoney(item?.amount)}
    </div>

    <div className='py-3'>
      <span
        className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-black capitalize ${
          type === 'success'
            ? 'border-[#BBF7D0] bg-[#ECFDF3] text-[#039855]'
            : 'border-[#FED7AA] bg-[#FFF7ED] text-[#F97316]'
        }`}
      >
        {type === 'success' ? <FiCheckCircle /> : <FiClock />}
        {item?.status || 'pending'}
      </span>
    </div>

    <div className='py-3'>
      {item?.createdAt ? moment(item.createdAt).format('LL') : 'N/A'}
    </div>
  </div>
)

const Payments = () => {
  const [amount, setAmount] = useState('')
  const dispatch = useDispatch()

  const { userInfo } = useSelector(state => state.auth)

  const {
    successMessage,
    errorMessage,
    loader,
    pendingWithdrows = [],
    successWithdrows = [],
    totalAmount,
    withdrowAmount,
    pendingAmount,
    availableAmount
  } = useSelector(state => state.payment)

  const sellerId = userInfo?._id || userInfo?.id

  useEffect(() => {
    if (sellerId) {
      dispatch(get_seller_payemt_details(sellerId))
    }
  }, [dispatch, sellerId])

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())

      if (sellerId) {
        dispatch(get_seller_payemt_details(sellerId))
      }
    }

    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }
  }, [errorMessage, successMessage, dispatch, sellerId])

  const sendRequest = e => {
    e.preventDefault()

    const requestAmount = Number(amount)

    if (!requestAmount || requestAmount <= 0) {
      toast.error('Please enter a valid amount')
      return
    }

    if (requestAmount > Number(availableAmount || 0)) {
      toast.error('Withdraw amount is greater than available balance')
      return
    }

    dispatch(
      send_withdrowal_request({
        amount: requestAmount,
        sellerId
      })
    )

    setAmount('')
  }

  const PendingRow = ({ index, style }) => (
    <PaymentRow
      index={index}
      style={style}
      item={pendingWithdrows[index]}
      type='pending'
    />
  )

  const SuccessRow = ({ index, style }) => (
    <PaymentRow
      index={index}
      style={style}
      item={successWithdrows[index]}
      type='success'
    />
  )

  return (
    <div className='px-3 md:px-7 py-6'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className='mb-7 animate-[fadeUp_.5s_ease-out_both]'>
        <div className='inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-black text-[#2563EB] mb-3'>
          <FiDollarSign />
          Seller Wallet
        </div>

        <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
          Payments & Withdrawals
        </h1>

        <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
          Track your confirmed sales balance and manage manual withdrawal requests.
        </p>
      </div>

      <div className='grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4'>
        <StatCard title='Total Sales' value={totalAmount} iconBg='bg-[#ECFDF3]' iconColor='text-[#039855]' glow='bg-[#12B76A]/25' />
        <StatCard title='Available Amount' value={availableAmount} iconBg='bg-[#EFF6FF]' iconColor='text-[#2563EB]' glow='bg-[#2563EB]/25' />
        <StatCard title='Withdrawn Amount' value={withdrowAmount} iconBg='bg-[#F0FDFA]' iconColor='text-[#0F766E]' glow='bg-[#14B8A6]/25' />
        <StatCard title='Pending Amount' value={pendingAmount} iconBg='bg-[#FFF7ED]' iconColor='text-[#F97316]' glow='bg-[#F97316]/25' />
      </div>

      <div className='mt-7 grid w-full grid-cols-1 gap-6 xl:grid-cols-2'>
        <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
          <div className='mb-5'>
            <h2 className='text-2xl font-black text-[#101828]'>
              Send Withdrawal Request
            </h2>
            <p className='mt-1 text-sm font-semibold text-[#667085]'>
              Request payout from your available balance.
            </p>
          </div>

          <form onSubmit={sendRequest} className='mb-7'>
            <div className='flex flex-col gap-3 sm:flex-row'>
              <input
                onChange={e => setAmount(e.target.value)}
                required
                value={amount}
                min='1'
                max={availableAmount || 0}
                type='number'
                className='h-12 w-full rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-black text-[#101828] outline-none focus:border-[#2563EB] focus:bg-white'
                name='amount'
                placeholder='Enter amount'
              />

              <button
                disabled={loader || !sellerId}
                className='inline-flex h-12 min-w-[140px] items-center justify-center gap-2 rounded-[18px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-5 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.25)] transition-all hover:-translate-y-1 disabled:opacity-60'
              >
                <FiSend />
                {loader ? 'Loading...' : 'Submit'}
              </button>
            </div>
          </form>

          <h2 className='mb-4 text-xl font-black text-[#101828]'>
            Pending Withdrawals
          </h2>

          <div className='overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
            <div className='min-w-[620px]'>
              <div className='grid grid-cols-[70px_1fr_1fr_1.2fr] border-b border-[#E6EAF2] bg-[#F8FAFC] px-4 text-xs font-black uppercase text-[#667085]'>
                <div className='py-4'>No</div>
                <div className='py-4'>Amount</div>
                <div className='py-4'>Status</div>
                <div className='py-4'>Date</div>
              </div>

              {pendingWithdrows.length > 0 ? (
                <List
                  style={{ minWidth: '620px', overflowX: 'hidden' }}
                  height={350}
                  itemCount={pendingWithdrows.length}
                  itemSize={58}
                  outerElementType={outerElementType}
                >
                  {PendingRow}
                </List>
              ) : (
                <div className='py-10 text-center font-black text-[#98A2B3]'>
                  No pending withdrawal requests.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className='rounded-[34px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
          <div className='mb-5'>
            <h2 className='text-2xl font-black text-[#101828]'>
              Successful Withdrawals
            </h2>
            <p className='mt-1 text-sm font-semibold text-[#667085]'>
              Confirmed payout history.
            </p>
          </div>

          <div className='overflow-x-auto rounded-[28px] border border-[#E6EAF2]'>
            <div className='min-w-[620px]'>
              <div className='grid grid-cols-[70px_1fr_1fr_1.2fr] border-b border-[#E6EAF2] bg-[#F8FAFC] px-4 text-xs font-black uppercase text-[#667085]'>
                <div className='py-4'>No</div>
                <div className='py-4'>Amount</div>
                <div className='py-4'>Status</div>
                <div className='py-4'>Date</div>
              </div>

              {successWithdrows.length > 0 ? (
                <List
                  style={{ minWidth: '620px', overflowX: 'hidden' }}
                  height={430}
                  itemCount={successWithdrows.length}
                  itemSize={58}
                  outerElementType={outerElementType}
                >
                  {SuccessRow}
                </List>
              ) : (
                <div className='py-10 text-center font-black text-[#98A2B3]'>
                  No successful withdrawals yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Payments