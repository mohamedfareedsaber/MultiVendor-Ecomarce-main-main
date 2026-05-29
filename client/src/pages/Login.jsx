import React, { useState, useEffect } from 'react'
import Headers from '../components/Headers'
import Footer from '../components/Footer'
import { FaFacebookF } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { AiOutlineGoogle } from 'react-icons/ai'
import FadeLoader from 'react-spinners/FadeLoader'
import { useSelector, useDispatch } from 'react-redux'
import { customer_login, messageClear } from '../store/reducers/authReducer'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { FiLock, FiMail } from 'react-icons/fi'

const Login = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { loader, successMessage, errorMessage, userInfo } = useSelector(state => state.auth)

  const [state, setState] = useState({
    email: '',
    password: ''
  })

  const inputHandle = e => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    })
  }

  const login = e => {
    e.preventDefault()
    dispatch(customer_login(state))
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
    }

    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }

    if (userInfo) {
      navigate('/')
    }
  }, [successMessage, errorMessage, userInfo, dispatch, navigate])

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Headers />

      {loader && (
        <div className="w-screen h-screen flex justify-center items-center fixed left-0 top-0 bg-black/30 z-[9999]">
          <FadeLoader color="#FF6B35" />
        </div>
      )}

      <main className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-14">
        <div className="grid grid-cols-2 md:grid-cols-1 bg-white rounded-[40px] overflow-hidden border border-slate-100 shadow-[0_30px_90px_rgba(15,23,42,0.08)]">
          <div className="p-12 sm:p-6">
            <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
              Welcome Back
            </p>

            <h1 className="text-5xl sm:text-4xl font-black text-[#111827] mt-3">
              {t('Login')}
            </h1>

            <p className="text-slate-500 mt-3">
              Login to continue shopping, track your orders and manage your wishlist.
            </p>

            <form onSubmit={login} className="mt-8">
              <div className="mb-5">
                <label htmlFor="email" className="font-black text-[#111827]">
                  {t('Email')}
                </label>

                <div className="mt-2 h-[54px] rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center px-4 focus-within:border-[#FF6B35] transition">
                  <FiMail className="text-slate-400 mr-3" />
                  <input
                    onChange={inputHandle}
                    value={state.email}
                    type="email"
                    id="email"
                    name="email"
                    placeholder={t('Email')}
                    className="w-full h-full bg-transparent outline-none text-slate-700"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="password" className="font-black text-[#111827]">
                  {t('Password')}
                </label>

                <div className="mt-2 h-[54px] rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center px-4 focus-within:border-[#FF6B35] transition">
                  <FiLock className="text-slate-400 mr-3" />
                  <input
                    onChange={inputHandle}
                    value={state.password}
                    type="password"
                    id="password"
                    name="password"
                    placeholder={t('Password')}
                    className="w-full h-full bg-transparent outline-none text-slate-700"
                  />
                </div>
              </div>

              <button className="w-full h-[54px] rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition">
                {t('Login')}
              </button>
            </form>

            <div className="flex items-center gap-3 my-7">
              <div className="h-[1px] bg-slate-200 flex-1" />
              <span className="text-slate-400 font-bold">{t('or')}</span>
              <div className="h-[1px] bg-slate-200 flex-1" />
            </div>

            <button className="w-full h-[52px] rounded-full bg-[#1877F2] text-white font-black flex justify-center items-center gap-2 mb-3">
              <FaFacebookF />
              {t('Login with Facebook')}
            </button>

            <button className="w-full h-[52px] rounded-full bg-white border border-slate-200 text-[#111827] font-black flex justify-center items-center gap-2">
              <AiOutlineGoogle className="text-xl" />
              Login with Google
            </button>

            <p className="text-center text-slate-500 mt-7">
              {t('You have no account?')}{' '}
              <Link className="text-[#FF6B35] font-black" to="/register">
                {t('Register')}
              </Link>
            </p>
          </div>

          <div className="relative md:hidden bg-[#0B1020]">
            <img
              className="w-full h-full object-cover opacity-80"
              src="/images/login.jpg"
              alt="login"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 right-10 text-white">
              <h2 className="text-5xl font-black leading-tight">
                Premium shopping starts here.
              </h2>
              <p className="text-white/60 mt-4">
                Access your dashboard, wishlist and orders in one clean experience.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Login