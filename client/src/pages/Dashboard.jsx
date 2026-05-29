import React, { useState } from 'react'
import Headers from '../components/Headers'
import Footer from '../components/Footer'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { FaList, FaTimes } from 'react-icons/fa'
import { RxDashboard } from 'react-icons/rx'
import { RiProductHuntLine } from 'react-icons/ri'
import { BsChat, BsHeart } from 'react-icons/bs'
import { TfiLock } from 'react-icons/tfi'
import { BiLogInCircle } from 'react-icons/bi'
import api from '../api/api'
import { useDispatch } from 'react-redux'
import { user_reset } from '../store/reducers/authReducer'
import { reset_count } from '../store/reducers/cardReducer'
import { useTranslation } from 'react-i18next'

const Dashboard = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const [filterShow, setFilterShow] = useState(false)

  const logout = async () => {
    try {
      await api.get('/customer/logout')
      localStorage.removeItem('customerToken')
      dispatch(user_reset())
      dispatch(reset_count())
      navigate('/login')
    } catch (error) {
      console.log(error?.response?.data || error.message)
    }
  }

  const menuItems = [
    {
      title: t('Dashboard'),
      path: '/dashboard',
      icon: RxDashboard
    },
    {
      title: t('My Orders'),
      path: '/dashboard/my-orders',
      icon: RiProductHuntLine
    },
    {
      title: t('Wishlist'),
      path: '/dashboard/my-wishlist',
      icon: BsHeart
    },
    {
      title: t('Chat'),
      path: '/dashboard/chat',
      icon: BsChat
    },
    {
      title: t('Change Password'),
      path: '/dashboard/chage-password',
      icon: TfiLock
    }
  ]

  const isActive = path => {
    if (path === '/dashboard') return pathname === '/dashboard'
    return pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Headers />

      <main className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-10">
        {/* Mobile Button */}
        <div className="hidden md-lg:flex justify-between items-center mb-6">
          <div>
            <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
              Account
            </p>
            <h1 className="text-3xl font-black text-[#111827]">
              My Dashboard
            </h1>
          </div>

          <button
            onClick={() => setFilterShow(true)}
            className="w-12 h-12 rounded-2xl bg-[#111827] text-white flex justify-center items-center"
          >
            <FaList />
          </button>
        </div>

        <div className="grid grid-cols-12 gap-8 relative">
          {/* Overlay */}
          <div
            onClick={() => setFilterShow(false)}
            className={`fixed inset-0 bg-black/50 z-[9998] transition md-lg:block hidden ${
              filterShow ? 'visible opacity-100' : 'invisible opacity-0'
            }`}
          />

          {/* Sidebar */}
          <aside
            className={`col-span-3 md-lg:fixed md-lg:top-0 md-lg:h-screen md-lg:w-[310px] md-lg:z-[9999] md-lg:transition-all md-lg:duration-300 ${
              filterShow ? 'md-lg:left-0' : 'md-lg:-left-[330px]'
            }`}
          >
            <div className="bg-white rounded-[30px] md-lg:rounded-none border border-slate-100 shadow-sm p-5 md-lg:h-full">
              <div className="hidden md-lg:flex justify-between items-center mb-7">
                <h2 className="text-2xl font-black text-[#111827]">
                  Menu
                </h2>

                <button
                  onClick={() => setFilterShow(false)}
                  className="w-10 h-10 rounded-full bg-[#F8FAFC] flex justify-center items-center"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="mb-7 p-5 rounded-[24px] bg-[#0B1020] text-white">
                <p className="text-white/50 text-sm">Welcome back</p>
                <h3 className="text-2xl font-black mt-1">
                  Customer Panel
                </h3>
              </div>

              <ul className="flex flex-col gap-2">
                {menuItems.map(item => {
                  const Icon = item.icon

                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => setFilterShow(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-black transition ${
                          isActive(item.path)
                            ? 'bg-[#FFF0EA] text-[#FF6B35]'
                            : 'text-slate-600 hover:bg-[#F8FAFC] hover:text-[#111827]'
                        }`}
                      >
                        <Icon className="text-xl" />
                        <span>{item.title}</span>
                      </Link>
                    </li>
                  )
                })}

                <li>
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-black text-red-500 hover:bg-red-50 transition"
                  >
                    <BiLogInCircle className="text-xl" />
                    <span>{t('Logout')}</span>
                  </button>
                </li>
              </ul>
            </div>
          </aside>

          {/* Content */}
          <section className="col-span-9 md-lg:col-span-12">
            <Outlet />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Dashboard