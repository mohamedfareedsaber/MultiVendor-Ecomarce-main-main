import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiMail, FiLock, FiUser, FiShoppingBag } from 'react-icons/fi'
import { PropagateLoader } from 'react-spinners'
import { useDispatch, useSelector } from 'react-redux'
import { overrideStyle } from '../../utils/utils'
import { messageClear, seller_register } from '../../store/Reducers/authReducer'

const Register = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { loader, errorMessage, successMessage } = useSelector(state => state.auth)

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

  const submit = e => {
    e.preventDefault()
    dispatch(seller_register(state))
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
      <div className='absolute -bottom-40 right-10 h-[520px] w-[520px] rounded-full bg-[#14B8A6]/12 blur-[140px]' />
      <div className='absolute top-[30%] right-[20%] h-[360px] w-[360px] rounded-full bg-[#F97316]/10 blur-[120px]' />

      <div className='relative grid w-full max-w-[980px] overflow-hidden rounded-[38px] border border-white bg-white/85 shadow-[0_35px_100px_rgba(15,23,42,0.16)] backdrop-blur-2xl md:grid-cols-[1fr_430px] animate-[fadeUp_.6s_ease-out_both]'>
        <div className='hidden md:flex relative min-h-[620px] flex-col justify-between overflow-hidden bg-[#101828] p-10 text-white'>
          <div className='absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563EB]/40 blur-[80px]' />
          <div className='absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#F97316]/35 blur-[80px]' />

          <div className='relative'>
            <div className='mb-8 flex h-16 w-16 items-center justify-center rounded-[24px] bg-white text-[#101828] shadow-xl'>
              <FiShoppingBag size={28} />
            </div>

            <h1 className='text-5xl font-black leading-tight tracking-tight'>
              Start selling smarter.
            </h1>

            <p className='mt-5 max-w-sm text-sm font-semibold leading-7 text-white/70'>
              Create your seller account and access a complete ecommerce dashboard for products, orders and payments.
            </p>
          </div>

          <div className='relative rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl'>
            <p className='text-xs font-black uppercase tracking-[0.25em] text-white/45'>
              Seller Program
            </p>
            <p className='mt-2 text-sm font-semibold text-white/75'>
              Register now and manage your shop from a professional workspace.
            </p>
          </div>
        </div>

        <div className='p-6 sm:p-9'>
          <div className='mb-7'>
            <div className='mb-4 inline-flex h-14 w-14 items-center justify-center rounded-[22px] bg-[#ECFDF3] text-[#039855]'>
              <FiUser size={24} />
            </div>

            <h2 className='text-3xl font-black tracking-tight text-[#101828]'>
              Create Seller Account
            </h2>

            <p className='mt-2 text-sm font-semibold text-[#667085]'>
              Register your account and start your ecommerce business.
            </p>
          </div>

          <form onSubmit={submit} className='space-y-4'>
            <div>
              <label htmlFor='name' className='mb-2 block text-sm font-black text-[#101828]'>
                Name
              </label>

              <div className='flex h-13 items-center gap-3 rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'>
                <FiUser className='text-[#98A2B3]' />
                <input
                  onChange={inputHandle}
                  value={state.name}
                  className='h-12 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none placeholder:text-[#98A2B3]'
                  type='text'
                  name='name'
                  placeholder='Your full name'
                  id='name'
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor='email' className='mb-2 block text-sm font-black text-[#101828]'>
                Email
              </label>

              <div className='flex h-13 items-center gap-3 rounded-[20px] border border-[#E6EAF2] bg-[#F8FAFC] px-4 transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:shadow-[0_12px_30px_rgba(37,99,235,0.10)]'>
                <FiMail className='text-[#98A2B3]' />
                <input
                  onChange={inputHandle}
                  value={state.email}
                  className='h-12 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none placeholder:text-[#98A2B3]'
                  type='email'
                  name='email'
                  placeholder='seller@example.com'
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
                  onChange={inputHandle}
                  value={state.password}
                  className='h-12 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none placeholder:text-[#98A2B3]'
                  type='password'
                  name='password'
                  placeholder='Create password'
                  id='password'
                  required
                />
              </div>
            </div>

            <div className='flex items-start gap-3 rounded-[18px] bg-[#F8FAFC] border border-[#E6EAF2] p-4'>
              <input
                className='mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]'
                type='checkbox'
                name='checkbox'
                id='checkbox'
                required
              />

              <label htmlFor='checkbox' className='text-sm font-semibold leading-6 text-[#667085]'>
                I agree to privacy policy & terms.
              </label>
            </div>

            <button
              disabled={loader}
              className='flex h-12 w-full items-center justify-center rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#14B8A6] text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70'
            >
              {loader ? <PropagateLoader color='#fff' cssOverride={overrideStyle} /> : 'Signup'}
            </button>

            <p className='pt-2 text-center text-sm font-semibold text-[#667085]'>
              Already have an account?{' '}
              <Link to='/login' className='font-black text-[#2563EB] hover:text-[#1D4ED8]'>
                Signin here
              </Link>
            </p>
            
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register