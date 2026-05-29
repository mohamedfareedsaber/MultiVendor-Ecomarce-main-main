import React from 'react'
import { Link } from 'react-router-dom'
import {
  FiClock,
  FiUserCheck,
  FiCreditCard,
  FiArrowRight,
  FiShield
} from 'react-icons/fi'

const Pending = () => {
  return (
    <div className='min-h-[calc(100vh-120px)] px-3 md:px-7 py-6 flex items-center justify-center'>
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

      <div className='relative w-full max-w-[760px] overflow-hidden rounded-[38px] border border-white bg-white/90 p-7 md:p-9 text-center shadow-[0_30px_90px_rgba(15,23,42,0.12)] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#F97316]/15 blur-[90px]' />
        <div className='absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-[#2563EB]/12 blur-[90px]' />
        <div className='absolute top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#14B8A6]/10 blur-[80px]' />

        <div className='relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-[34px] bg-[#FFF7ED] text-[#F97316] shadow-sm'>
          <FiClock size={44} />
        </div>

        <div className='relative mb-4 inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-4 py-2 text-xs font-black text-[#F97316]'>
          <FiShield />
          Account Under Review
        </div>

        <h1 className='relative text-3xl md:text-5xl font-black tracking-tight text-[#101828]'>
          Your seller account is pending
        </h1>

        <p className='relative mx-auto mt-4 max-w-[560px] text-sm md:text-base font-semibold leading-7 text-[#667085]'>
          Please complete your shop information and activate your Stripe Connect account.
          After that, the admin team will review and activate your seller account.
        </p>

        <div className='relative mt-8 grid grid-cols-1 gap-4 md:grid-cols-3'>
          <div className='rounded-[26px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
            <div className='mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#EFF6FF] text-[#2563EB]'>
              <FiUserCheck />
            </div>
            <h3 className='font-black text-[#101828]'>Complete Info</h3>
            <p className='mt-1 text-xs font-semibold text-[#667085]'>
              Add shop and address details.
            </p>
          </div>

          <div className='rounded-[26px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
            <div className='mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#ECFDF3] text-[#039855]'>
              <FiCreditCard />
            </div>
            <h3 className='font-black text-[#101828]'>Activate Stripe</h3>
            <p className='mt-1 text-xs font-semibold text-[#667085]'>
              Connect payout account.
            </p>
          </div>

          <div className='rounded-[26px] border border-[#E6EAF2] bg-[#F8FAFC] p-5'>
            <div className='mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[20px] bg-[#FFF7ED] text-[#F97316]'>
              <FiClock />
            </div>
            <h3 className='font-black text-[#101828]'>Admin Review</h3>
            <p className='mt-1 text-xs font-semibold text-[#667085]'>
              Wait for final approval.
            </p>
          </div>
        </div>

        <Link
          to='/seller/dashboard/profile'
          className='relative mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1'
        >
          Update Information
          <FiArrowRight />
        </Link>
      </div>
    </div>
  )
}

export default Pending