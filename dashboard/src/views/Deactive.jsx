import React from 'react'
import { Link } from 'react-router-dom'
import { FiAlertTriangle, FiMessageCircle } from 'react-icons/fi'

const Deactive = () => {
  return (
    <div className='min-h-[calc(100vh-120px)] px-3 md:px-7 py-6 flex items-center justify-center'>
      <div className='relative w-full max-w-[620px] overflow-hidden rounded-[36px] border border-white bg-white/90 p-8 text-center shadow-[0_30px_90px_rgba(15,23,42,0.12)]'>
        <div className='absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F97316]/15 blur-[80px]' />
        <div className='absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#2563EB]/12 blur-[80px]' />

        <div className='relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-[28px] bg-[#FFF7ED] text-[#F97316]'>
          <FiAlertTriangle size={36} />
        </div>

        <h1 className='relative text-3xl font-black text-[#101828]'>
          Account Deactivated
        </h1>

        <p className='relative mt-3 text-sm font-semibold leading-7 text-[#667085]'>
          Your seller account is currently deactivated. Please contact support to review your account status.
        </p>

        <Link
          to='/seller/dashboard/chat-support'
          className='relative mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1'
        >
          <FiMessageCircle />
          Contact Support
        </Link>
      </div>
    </div>
  )
}

export default Deactive