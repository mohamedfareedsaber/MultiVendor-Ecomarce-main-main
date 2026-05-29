import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { getNavs } from '../navigation/index'
import { logout } from '../store/Reducers/authReducer'
import { BiLogInCircle } from 'react-icons/bi'
import { FiZap } from 'react-icons/fi'
import logo from '../assets/mf-logo.png'

const Sidebar = ({ showSidebar, setShowSidebar }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { role } = useSelector(state => state.auth)
  const { pathname } = useLocation()
  const [allNav, setAllNav] = useState([])

  useEffect(() => {
    setAllNav(getNavs(role))
  }, [role])

  const handleLogout = () => {
    dispatch(logout({ navigate, role }))
    setShowSidebar(false)
  }

  return (
    <>
      <div
        onClick={() => setShowSidebar(false)}
        className={`fixed inset-0 z-40 bg-[#101828]/55 backdrop-blur-md transition-all duration-300 lg:hidden ${
          showSidebar ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      />

      <aside
        className={`fixed top-0 z-50 h-screen w-[292px] border-r border-white/70 bg-white/85 backdrop-blur-2xl shadow-[0_30px_90px_rgba(15,23,42,0.13)] transition-all duration-500 ease-out ${
          showSidebar ? 'left-0' : '-left-[292px] lg:left-0'
        }`}
      >
        <div className='absolute left-0 top-0 h-full w-[6px] bg-gradient-to-b from-[#2563EB] via-[#14B8A6] to-[#F97316]' />

        <div className='relative h-full flex flex-col'>
          <div className='h-[92px] shrink-0 px-6 flex items-center border-b border-[#E6EAF2]'>
            <Link to='/' className='flex items-center gap-3'>
              <div className='relative h-[54px] w-[54px] rounded-[22px] overflow-hidden bg-white border border-[#E6EAF2] shadow-[0_12px_30px_rgba(15,23,42,0.10)]'>
                <img className='h-full w-full object-cover' src={logo} alt='Logo' />
                <div className='absolute inset-0 bg-gradient-to-tr from-[#2563EB]/10 to-transparent' />
              </div>

              <div>
                <h2 className='text-[20px] font-black tracking-tight text-[#101828]'>
                  MarketHub
                </h2>
                <p className='text-xs font-bold text-[#667085]'>
                  Ecommerce Command
                </p>
              </div>
            </Link>
          </div>

          <div className='shrink-0 px-5 pt-6'>
            <div className='mb-5 rounded-[24px] border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] to-[#F0FDFA] p-4'>
              <div className='flex items-center gap-3'>
                <div className='flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#2563EB] text-white shadow-lg shadow-blue-500/25'>
                  <FiZap />
                </div>

                <div>
                  <p className='text-sm font-black text-[#101828]'>Store Mode</p>
                  <p className='text-xs font-bold text-[#667085] capitalize'>{role}</p>
                </div>
              </div>
            </div>

            <p className='px-3 mb-3 text-[11px] font-black uppercase tracking-[0.24em] text-[#98A2B3]'>
              Navigation
            </p>
          </div>

          <div className='flex-1 overflow-y-auto px-5 pb-5 sidebar-scroll'>
            <ul className='space-y-2'>
              {allNav.map((n, i) => {
                const active = pathname === n.path

                return (
                  <li key={i}>
                    <Link
                      to={n.path}
                      onClick={() => setShowSidebar(false)}
                      className={`group relative flex items-center gap-3 rounded-[20px] px-4 py-3.5 text-sm font-black transition-all duration-300 ${
                        active
                          ? 'bg-[#101828] text-white shadow-[0_18px_45px_rgba(16,24,40,0.24)]'
                          : 'text-[#667085] hover:bg-[#F2F4F7] hover:text-[#101828]'
                      }`}
                    >
                      {active && (
                        <>
                          <span className='absolute -left-5 top-1/2 h-10 w-1.5 -translate-y-1/2 rounded-r-full bg-[#F97316]' />
                          <span className='absolute inset-0 rounded-[20px] bg-gradient-to-r from-[#2563EB]/30 via-transparent to-[#14B8A6]/20' />
                        </>
                      )}

                      <span
                        className={`relative flex h-9 w-9 items-center justify-center rounded-[15px] text-lg transition-all duration-300 ${
                          active
                            ? 'bg-white text-[#101828]'
                            : 'bg-white text-[#98A2B3] group-hover:text-[#2563EB] group-hover:shadow-sm'
                        }`}
                      >
                        {n.icon}
                      </span>

                      <span className='relative'>{n.title}</span>
                    </Link>
                  </li>
                )
              })}

              <li className='pt-5 mt-5 border-t border-[#E6EAF2]'>
                <button
                  onClick={handleLogout}
                  className='group flex w-full items-center gap-3 rounded-[20px] px-4 py-3.5 text-sm font-black text-[#667085] transition-all duration-300 hover:bg-[#FFF1F3] hover:text-[#E11D48]'
                >
                  <span className='flex h-9 w-9 items-center justify-center rounded-[15px] bg-white text-lg text-[#98A2B3] group-hover:text-[#E11D48]'>
                    <BiLogInCircle />
                  </span>
                  <span>Logout</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <style>{`
          .sidebar-scroll::-webkit-scrollbar {
            width: 6px;
          }

          .sidebar-scroll::-webkit-scrollbar-track {
            background: transparent;
          }

          .sidebar-scroll::-webkit-scrollbar-thumb {
            background: #CBD5E1;
            border-radius: 999px;
          }

          .sidebar-scroll::-webkit-scrollbar-thumb:hover {
            background: #94A3B8;
          }
        `}</style>
      </aside>
    </>
  )
}

export default Sidebar