import React from 'react'
import PuffLoader from 'react-spinners/PuffLoader'

const Loading = () => {
  return (
    <div className='relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#F4F7FB]'>

      {/* Background Glow */}
      <div className='absolute -top-40 left-20 h-[400px] w-[400px] rounded-full bg-[#2563EB]/10 blur-[120px]' />
      <div className='absolute bottom-0 right-10 h-[400px] w-[400px] rounded-full bg-[#14B8A6]/10 blur-[120px]' />

      {/* Loader Container */}
      <div className='relative flex flex-col items-center gap-6 rounded-[30px] border border-white bg-white/80 px-10 py-10 backdrop-blur-xl shadow-[0_30px_80px_rgba(15,23,42,0.12)]'>

        {/* Spinner */}
        <PuffLoader color={'#2563EB'} loading={true} size={90} />

        {/* Text */}
        <div className='text-center'>
          <h2 className='text-lg font-black text-[#101828]'>
            Loading Dashboard
          </h2>
          <p className='mt-1 text-sm font-semibold text-[#667085]'>
            Please wait, preparing your data...
          </p>
        </div>

      </div>
    </div>
  )
}

export default Loading