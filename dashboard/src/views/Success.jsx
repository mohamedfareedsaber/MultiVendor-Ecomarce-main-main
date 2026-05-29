import React from 'react'
import { Link } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'

const Success = () => {
  return (
    <div className='w-full min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4'>
      <div className='max-w-[520px] w-full rounded-[36px] border border-white bg-white/90 p-10 text-center shadow-[0_24px_75px_rgba(15,23,42,0.08)]'>
        
        <div className='mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#ECFDF3] text-[#039855]'>
          <FiCheckCircle size={52} />
        </div>

        <h1 className='mt-7 text-3xl font-black text-[#101828]'>
          Account Activated
        </h1>

        <p className='mt-3 text-sm md:text-base font-semibold leading-7 text-[#667085]'>
          Your seller account is now active and ready to receive orders.
        </p>

        <div className='mt-8'>
          <Link
            to='/seller/dashboard'
            className='inline-flex h-12 items-center justify-center rounded-[18px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] px-8 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.25)] transition-all hover:-translate-y-1'
          >
            Go To Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Success