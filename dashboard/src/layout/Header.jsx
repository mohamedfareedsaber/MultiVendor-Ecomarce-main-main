import React from 'react'
import { FaList } from 'react-icons/fa'
import { FiSearch, FiBell, FiShoppingBag } from 'react-icons/fi'
import { useSelector } from 'react-redux'
import sellerImage from '../assets/seller.png'
import adminImage from '../assets/admin.jpg'

const Header = ({ showSidebar, setShowSidebar }) => {
  const { userInfo } = useSelector(state => state.auth)

  return (
    <header className='fixed left-0 top-0 z-40 w-full px-3 py-4 lg:px-7'>
      <div className='ml-0 lg:ml-[292px] h-[74px] rounded-[30px] border border-white/80 bg-white/80 backdrop-blur-2xl shadow-[0_22px_65px_rgba(15,23,42,0.10)] flex items-center justify-between px-4 md:px-6 transition-all duration-500'>
        <div className='flex items-center gap-4'>
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className='flex lg:hidden h-12 w-12 items-center justify-center rounded-[20px] bg-[#101828] text-white shadow-xl shadow-slate-900/20 active:scale-95 transition-all'
          >
            <FaList />
          </button>

          <div className='hidden md:flex items-center gap-3 w-[430px] rounded-[22px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-3.5 text-[#667085] focus-within:border-[#2563EB] focus-within:bg-white focus-within:shadow-[0_12px_30px_rgba(37,99,235,0.10)] transition-all duration-300'>
            <FiSearch className='text-[#98A2B3]' />
            <input
              className='w-full bg-transparent outline-none text-sm font-semibold text-[#101828] placeholder:text-[#98A2B3]'
              type='text'
              name='search'
              placeholder='Search orders, products, sellers, customers...'
            />
          </div>
        </div>

        <div className='flex items-center gap-3 md:gap-4'>
          

          <button className='relative h-12 w-12 rounded-[20px] bg-[#F8FAFC] border border-[#E6EAF2] flex items-center justify-center text-[#667085] hover:bg-white hover:text-[#2563EB] hover:shadow-md transition-all'>
            <FiBell />
            <span className='absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[#F97316] ring-4 ring-white animate-pulse' />
          </button>

          <div className='flex items-center gap-3 rounded-[22px] bg-[#F8FAFC] border border-[#E6EAF2] px-3 py-2'>
            <div className='hidden sm:flex flex-col text-right'>
              <h2 className='text-sm font-black text-[#101828] leading-5'>
                {userInfo?.name}
              </h2>
              <span className='text-xs capitalize font-bold text-[#667085]'>
                {userInfo?.role}
              </span>
            </div>

            <img
              className='h-[48px] w-[48px] rounded-[18px] object-cover border-2 border-white shadow-md'
              src={
                userInfo?.image
                  ? userInfo.image
                  : userInfo?.role === 'admin'
                    ? adminImage
                    : sellerImage
              }
              alt='User'
            />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header