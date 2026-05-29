import React, { useEffect, useState } from 'react'
import Headers from '../components/Headers'
import Footer from '../components/Footer'
import { FaFacebookF } from 'react-icons/fa'
import FadeLoader from 'react-spinners/FadeLoader'
import { Link, useNavigate } from 'react-router-dom'
import { AiOutlineGoogle } from 'react-icons/ai'
import { useSelector, useDispatch } from 'react-redux'
import toast from 'react-hot-toast'
import { customer_register, messageClear } from '../store/reducers/authReducer'
import { FiUser, FiMail, FiLock } from 'react-icons/fi'

const Register = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { loader, successMessage, errorMessage, userInfo } = useSelector(state => state.auth)

  const [state, setState] = useState({
    name: '',
    email: '',
    password: ''
  })

  const inputHandle = e => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    })
  }

  const register = e => {
    e.preventDefault()
    dispatch(customer_register(state))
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
      {loader && (
        <div className="w-screen h-screen flex justify-center items-center fixed left-0 top-0 bg-black/30 z-[9999]">
          <FadeLoader color="#FF6B35" />
        </div>
      )}

      <Headers />

      <main className="max-w-[1500px] mx-auto px-16 md-lg:px-10 sm:px-5 py-14">
        <div className="grid grid-cols-2 md:grid-cols-1 bg-white rounded-[40px] overflow-hidden border border-slate-100 shadow-[0_30px_90px_rgba(15,23,42,0.08)]">
          <div className="p-12 sm:p-6">
            <p className="text-sm uppercase tracking-[4px] font-black text-[#FF6B35]">
              Create Account
            </p>

            <h1 className="text-5xl sm:text-4xl font-black text-[#111827] mt-3">
              Register
            </h1>

            <p className="text-slate-500 mt-3">
              Join us to shop faster, save wishlist items and track your orders.
            </p>

            <form onSubmit={register} className="mt-8">
              <div className="mb-5">
                <label htmlFor="name" className="font-black text-[#111827]">
                  Name
                </label>

                <div className="mt-2 h-[54px] rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center px-4 focus-within:border-[#FF6B35] transition">
                  <FiUser className="text-slate-400 mr-3" />
                  <input
                    onChange={inputHandle}
                    value={state.name}
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Name"
                    required
                    className="w-full h-full bg-transparent outline-none text-slate-700"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="email" className="font-black text-[#111827]">
                  Email
                </label>

                <div className="mt-2 h-[54px] rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center px-4 focus-within:border-[#FF6B35] transition">
                  <FiMail className="text-slate-400 mr-3" />
                  <input
                    onChange={inputHandle}
                    value={state.email}
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email"
                    required
                    className="w-full h-full bg-transparent outline-none text-slate-700"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="password" className="font-black text-[#111827]">
                  Password
                </label>

                <div className="mt-2 h-[54px] rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center px-4 focus-within:border-[#FF6B35] transition">
                  <FiLock className="text-slate-400 mr-3" />
                  <input
                    onChange={inputHandle}
                    value={state.password}
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Password"
                    required
                    className="w-full h-full bg-transparent outline-none text-slate-700"
                  />
                </div>
              </div>

              <button className="w-full h-[54px] rounded-full bg-[#111827] text-white font-black hover:bg-[#FF6B35] transition">
                Register
              </button>
            </form>

            <div className="flex items-center gap-3 my-7">
              <div className="h-[1px] bg-slate-200 flex-1" />
              <span className="text-slate-400 font-bold">or</span>
              <div className="h-[1px] bg-slate-200 flex-1" />
            </div>

            <button className="w-full h-[52px] rounded-full bg-[#1877F2] text-white font-black flex justify-center items-center gap-2 mb-3">
              <FaFacebookF />
              Facebook
            </button>

            <button className="w-full h-[52px] rounded-full bg-white border border-slate-200 text-[#111827] font-black flex justify-center items-center gap-2">
              <AiOutlineGoogle className="text-xl" />
              Google
            </button>

            <p className="text-center text-slate-500 mt-7">
              You have an account?{' '}
              <Link className="text-[#FF6B35] font-black" to="/login">
                Login
              </Link>
            </p>
          </div>

          <div className="relative md:hidden bg-[#0B1020]">
            <img
              className="w-full h-full object-cover opacity-80"
              src="/images/login.jpg"
              alt="register"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent" />

            <div className="absolute bottom-10 left-10 right-10 text-white">
              <h2 className="text-5xl font-black leading-tight">
                Start your premium shopping journey.
              </h2>
              <p className="text-white/60 mt-4">
                Create your account and enjoy a better ecommerce experience.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Register