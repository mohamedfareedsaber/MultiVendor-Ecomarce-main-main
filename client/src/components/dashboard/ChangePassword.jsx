import React, { useState } from 'react'
import { FiLock, FiEye, FiEyeOff } from 'react-icons/fi'

const ChangePassword = () => {
  const [showOld, setShowOld] = useState(false)
  const [showNew, setShowNew] = useState(false)

  return (
    <div className="bg-white rounded-[30px] border border-slate-100 shadow-sm p-7">
      <div className="flex items-center gap-4 mb-7">
        <div className="w-14 h-14 rounded-2xl bg-[#FFF0EA] text-[#FF6B35] flex items-center justify-center text-2xl">
          <FiLock />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
            Security
          </p>
          <h2 className="text-3xl font-black text-[#111827]">
            Change Password
          </h2>
        </div>
      </div>

      <form className="max-w-xl">
        <div className="flex flex-col gap-2 mb-5">
          <label htmlFor="old_password" className="font-bold text-[#111827]">
            Old Password
          </label>

          <div className="relative">
            <input
              type={showOld ? 'text' : 'password'}
              id="old_password"
              name="old_password"
              placeholder="Enter old password"
              className="w-full h-[52px] outline-none px-4 pr-12 border border-slate-200 rounded-2xl text-slate-600 bg-[#F8FAFC] focus:border-[#FF6B35] transition"
            />

            <button
              type="button"
              onClick={() => setShowOld(!showOld)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showOld ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 mb-7">
          <label htmlFor="new_password" className="font-bold text-[#111827]">
            New Password
          </label>

          <div className="relative">
            <input
              type={showNew ? 'text' : 'password'}
              id="new_password"
              name="new_password"
              placeholder="Enter new password"
              className="w-full h-[52px] outline-none px-4 pr-12 border border-slate-200 rounded-2xl text-slate-600 bg-[#F8FAFC] focus:border-[#FF6B35] transition"
            />

            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showNew ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        <button className="px-9 py-4 rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition">
          Update Password
        </button>
      </form>
    </div>
  )
}

export default ChangePassword