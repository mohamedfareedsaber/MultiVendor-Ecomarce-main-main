import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiShoppingBag } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { PropagateLoader } from 'react-spinners'
import { overrideStyle } from '../../utils/utils'
import { messageClear, seller_login } from '../../store/Reducers/authReducer'

const Login = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { loader, errorMessage, successMessage } = useSelector(state => state.auth)

 const [state, setState] = useState({
  email: 'mohamedfareedsaber.2008@gmail.com',
  password: '12345678'
})

  const inputHandle = e => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    })
  }

  const submit = e => {
    e.preventDefault()
    dispatch(seller_login(state))
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
      navigate('/')
    }

    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }
  }, [successMessage, errorMessage, dispatch, navigate])

  return (
    <div className='relative min-h-screen w-full overflow-hidden bg-[#F4F7FB] flex items-center justify-center p-4'>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className='absolute -top-40 left-10 h-[520px] w-[520px] rounded-full bg-[#2563EB]/12 blur-[140px]' />
      <div className='absolute -bottom-40 right-10 h-[520px] w-[520px] rounded-full bg-[#F97316]/12 blur-[140px]' />

      <div className='relative grid w-full max-w-[980px] overflow-hidden rounded-[38px] border border-white bg-white/85 shadow-[0_35px_100px_rgba(15,23,42,0.16)] backdrop-blur-2xl md:grid-cols-[1fr_430px] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='hidden md:flex relative min-h-[560px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101828] via-[#1D2939] to-[#2563EB] p-10 text-white'>
          <div className='absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F97316]/35 blur-[80px]' />
          <div className='absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#14B8A6]/35 blur-[80px]' />

          <div className='relative'>
            <div className='mb-8 flex h-16 w-16 items-center justify-center rounded-[24px] bg-white text-[#101828] shadow-xl'>
              <FiShoppingBag size={28} />
            </div>

            <h1 className='text-5xl font-black leading-tight tracking-tight'>
              Grow your store with us.
            </h1>

            <p className='mt-5 max-w-sm text-sm font-semibold leading-7 text-white/70'>
              Access your seller dashboard, manage products, orders and payments from one premium workspace.
            </p>
          </div>

          <div className='relative grid grid-cols-3 gap-3'>
            <div className='rounded-[22px] bg-white/10 p-4 backdrop-blur-xl'>
              <p className='text-2xl font-black'>24/7</p>
              <p className='text-xs font-bold text-white/60'>Store Access</p>
            </div>
            <div className='rounded-[22px] bg-white/10 p-4 backdrop-blur-xl'>
              <p className='text-2xl font-black'>Fast</p>
              <p className='text-xs font-bold text-white/60'>Orders</p>
            </div>
            <div className='rounded-[22px] bg-white/10 p-4 backdrop-blur-xl'>
              <p className='text-2xl font-black'>Safe</p>
              <p className='text-xs font-bold text-white/60'>Payments</p>
            </div>
          </div>
        </div>

        <div className='p-6 sm:p-9'>
          <div className='mb-8'>
            <div className='mb-4 inline-flex h-14 w-14 items-center justify-center rounded-[22px] bg-[#EFF6FF] text-[#2563EB]'>
              <FiShoppingBag size={24} />
            </div>

            <h2 className='text-3xl font-black tracking-tight text-[#101828]'>
              Seller Login
            </h2>

            <p className='mt-2 text-sm font-semibold text-[#667085]'>
              Sign in to your account and start managing your business.
            </p>
          </div>

          <form onSubmit={submit} className='space-y-4'>
            <div>
              <label htmlFor='email' className='mb-2 block text-sm font-black text-[#101828]'>
                Email
              </label>

              <div className='flex h-13 items-center gap-3 rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'>
                <FiMail className='text-[#98A2B3]' />

<input
  onChange={inputHandle} // أضفنا دالة التغيير وحذفنا readOnly
  value={state.email}
  className='h-12 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none'
  type='email'
  name='email'
  id='email'
  required
/>
              </div>
            </div>

            <div>
              <label htmlFor='password' className='mb-2 block text-sm font-black text-[#101828]'>
                Password
              </label>

              <div className='flex h-13 items-center gap-3 rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'>
                <FiLock className='text-[#98A2B3]' />

<input
  onChange={inputHandle} // أضفنا دالة التغيير وحذفنا readOnly
  value={state.password}
  className='h-12 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none'
  type='password'
  name='password'
  id='password'
  required
/>
              </div>
            </div>

            <button
              disabled={loader}
              className='mt-3 flex h-12 w-full items-center justify-center rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70'
            >
              {loader ? <PropagateLoader color='#fff' cssOverride={overrideStyle} /> : 'Login'}
            </button>

            <p className='pt-2 text-center text-sm font-semibold text-[#667085]'>
              Are you admin?{' '}
              <Link
                to='/admin/login'
                className='font-black text-[#2563EB] hover:text-[#1D4ED8]'
              >
                Login as Admin
              </Link>
            </p>

            <p className='text-center text-sm font-semibold text-[#667085]'>
              Don&apos;t have an account?{' '}
              <Link to='/register' className='font-black text-[#2563EB] hover:text-[#1D4ED8]'>
                Signup here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login