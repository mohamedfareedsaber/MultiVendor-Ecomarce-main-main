import React from 'react'
import { Link } from 'react-router-dom'
import { FiLock, FiArrowLeft } from 'react-icons/fi'

const UnAuthorized = () => {
  return (
    <div className='relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#F4F7FB] p-4'>
      <div className='absolute -top-40 left-20 h-[520px] w-[520px] rounded-full bg-[#E11D48]/10 blur-[140px]' />
      <div className='absolute -bottom-40 right-20 h-[520px] w-[520px] rounded-full bg-[#2563EB]/12 blur-[140px]' />

      <div className='relative w-full max-w-[620px] overflow-hidden rounded-[36px] border border-white bg-white/90 p-8 text-center shadow-[0_30px_90px_rgba(15,23,42,0.12)]'>
        <div className='mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-[28px] bg-[#FFF1F3] text-[#E11D48]'>
          <FiLock size={36} />
        </div>

        <h1 className='text-4xl font-black tracking-tight text-[#101828]'>
          Access Denied
        </h1>

        <p className='mx-auto mt-3 max-w-md text-sm font-semibold leading-7 text-[#667085]'>
          You don&apos;t have permission to access this page. Please return to your dashboard.
        </p>

        <Link
          to='/'
          className='mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-[20px] bg-[#101828] px-7 text-sm font-black text-white shadow-[0_18px_45px_rgba(16,24,40,0.20)] transition-all hover:-translate-y-1 hover:bg-[#2563EB]'
        >
          <FiArrowLeft />
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default UnAuthorized