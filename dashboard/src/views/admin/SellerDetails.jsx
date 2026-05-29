import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useSelector, useDispatch } from 'react-redux'
import { FiUser, FiMapPin, FiCreditCard, FiCheckCircle } from 'react-icons/fi'
import {
  get_seller,
  seller_status_update,
  messageClear
} from '../../store/Reducers/sellerReducer'

const InfoRow = ({ label, value }) => (
  <div className='flex items-center justify-between gap-4 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-3'>
    <span className='text-sm font-black text-[#667085]'>{label}</span>
    <span className='text-sm font-black text-[#101828] text-right'>
      {value || 'N/A'}
    </span>
  </div>
)

const SellerDetails = () => {
  const dispatch = useDispatch()
  const { seller, successMessage } = useSelector(state => state.seller)
  const { sellerId } = useParams()

  const [status, setStatus] = useState('')

  useEffect(() => {
    dispatch(get_seller(sellerId))
  }, [sellerId, dispatch])

  const submit = e => {
    e.preventDefault()

    dispatch(seller_status_update({
      sellerId,
      status
    }))
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
    }
  }, [successMessage, dispatch])

  useEffect(() => {
    if (seller) {
      setStatus(seller.status)
    }
  }, [seller])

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
          <FiUser />
          Seller Profile
        </div>

        <h1 className='text-3xl md:text-4xl font-black tracking-tight text-[#101828]'>
          Seller Details
        </h1>

        <p className='mt-2 text-sm md:text-base font-semibold text-[#667085]'>
          Review seller data, shop address and update account status.
        </p>
      </div>

      <div className='rounded-[36px] border border-white bg-white/90 p-5 shadow-[0_24px_75px_rgba(15,23,42,0.08)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='grid grid-cols-1 xl:grid-cols-[320px_1fr_1fr] gap-6'>
          <div className='rounded-[32px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
            <div className='h-[260px] overflow-hidden rounded-[28px] border-2 border-white bg-white shadow-sm'>
              {seller?.image ? (
                <img
                  className='h-full w-full object-cover'
                  src={seller.image}
                  alt={seller?.name}
                />
              ) : (
                <div className='flex h-full w-full items-center justify-center text-sm font-black text-[#98A2B3]'>
                  Image not uploaded
                </div>
              )}
            </div>

            <div className='mt-5 text-center'>
              <h2 className='text-2xl font-black text-[#101828]'>
                {seller?.name || 'Seller'}
              </h2>

              <p className='mt-1 text-sm font-bold text-[#667085]'>
                {seller?.email || 'N/A'}
              </p>

              <span
                className={`mt-4 inline-flex rounded-full border px-4 py-2 text-xs font-black capitalize ${
                  seller?.status === 'active'
                    ? 'border-[#BBF7D0] bg-[#ECFDF3] text-[#039855]'
                    : 'border-[#FECDD3] bg-[#FFF1F3] text-[#E11D48]'
                }`}
              >
                {seller?.status || 'N/A'}
              </span>
            </div>
          </div>

          <div className='rounded-[32px] border border-[#E6EAF2] bg-white p-5'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#EFF6FF] text-[#2563EB]'>
                <FiUser />
              </div>

              <h2 className='text-xl font-black text-[#101828]'>
                Basic Info
              </h2>
            </div>

            <div className='space-y-3'>
              <InfoRow label='Name' value={seller?.name} />
              <InfoRow label='Email' value={seller?.email} />
              <InfoRow label='Role' value={seller?.role} />
              <InfoRow label='Status' value={seller?.status} />
              <InfoRow label='Payment Account' value={seller?.payment} />
            </div>
          </div>

          <div className='rounded-[32px] border border-[#E6EAF2] bg-white p-5'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#ECFDF3] text-[#039855]'>
                <FiMapPin />
              </div>

              <h2 className='text-xl font-black text-[#101828]'>
                Shop Address
              </h2>
            </div>

            <div className='space-y-3'>
              <InfoRow label='Shop Name' value={seller?.shopInfo?.shopName} />
              <InfoRow label='Division' value={seller?.shopInfo?.division} />
              <InfoRow label='District' value={seller?.shopInfo?.district} />
              <InfoRow label='Sub-District' value={seller?.shopInfo?.sub_district} />
            </div>
          </div>
        </div>

        <form
          onSubmit={submit}
          className='mt-6 rounded-[32px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'
        >
          <div className='mb-4 flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#FFF7ED] text-[#F97316]'>
              <FiCreditCard />
            </div>

            <div>
              <h2 className='text-xl font-black text-[#101828]'>
                Update Seller Status
              </h2>
              <p className='text-sm font-semibold text-[#667085]'>
                Activate or deactivate seller account.
              </p>
            </div>
          </div>

          <div className='flex flex-col sm:flex-row gap-4'>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className='h-12 rounded-[18px] border border-[#E6EAF2] bg-white px-4 text-sm font-black text-[#101828] outline-none transition-all focus:border-[#2563EB]'
              required
            >
              <option value=''>-- select status --</option>
              <option value='active'>Active</option>
              <option value='deactive'>Deactive</option>
            </select>

            <button className='inline-flex h-12 items-center justify-center gap-2 rounded-[18px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white shadow-[0_18px_40px_rgba(37,99,235,0.25)] transition-all hover:-translate-y-1'>
              <FiCheckCircle />
              Submit Update
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SellerDetails