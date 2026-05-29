import React from 'react'
import { FiSearch, FiSliders } from 'react-icons/fi'

const Search = ({ setParPage, setSearchValue, searchValue }) => {
  return (
    <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>

      {/* Rows Selector */}
      <div className='flex items-center gap-3'>
        <div className='flex h-12 w-12 items-center justify-center rounded-[18px] bg-[#F8FAFC] border border-[#E6EAF2] text-[#667085]'>
          <FiSliders />
        </div>

        <select
          onChange={(e) => setParPage(parseInt(e.target.value))}
          className='h-12 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 text-sm font-black text-[#101828] outline-none transition-all focus:border-[#2563EB] focus:bg-white'
        >
          <option value="5">5 rows</option>
          <option value="15">15 rows</option>
          <option value="25">25 rows</option>
        </select>
      </div>

      {/* Search Input */}
      <div className='flex h-12 min-w-[260px] md:min-w-[320px] items-center gap-3 rounded-[18px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'>

        <FiSearch className='text-[#98A2B3]' />

        <input
          onChange={(e) => setSearchValue(e.target.value)}
          value={searchValue}
          className='w-full bg-transparent text-sm font-semibold text-[#101828] outline-none placeholder:text-[#98A2B3]'
          type="text"
          placeholder='Search anything...'
        />

      </div>
    </div>
  )
}

export default Search